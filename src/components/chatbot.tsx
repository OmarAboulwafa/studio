
"use client";

import { useState, useEffect, useRef } from 'react';
import { Bot, Minus, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { sendMessage } from '@/ai/flows/chat-flow';
import { ScrollArea } from './ui/scroll-area';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
};

const WELCOME_MESSAGE = 'Hello! How can I help you today?';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [welcomeMessage, setWelcomeMessage] = useState('');
  const [welcomeMessageDismissed, setWelcomeMessageDismissed] = useState(false);

  useEffect(() => {
    // Show welcome message after a short delay
    const timer = setTimeout(() => {
      setIsOpen(true);
      setMessages([
        {
          id: 'welcome',
          text: WELCOME_MESSAGE,
          sender: 'ai',
        },
      ]);
      setWelcomeMessage(WELCOME_MESSAGE);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = messages
        .filter((msg) => msg.id !== 'welcome') // Don't include welcome message in history
        .map((msg) => ({
          role: msg.sender === 'user' ? ('user' as const) : ('model' as const),
          content: [{ text: msg.text }],
        }));

      const aiResponseText = await sendMessage([
        ...chatHistory,
        { role: 'user', content: [{ text: input }] },
      ]);

      const aiMessage: Message = {
        id: Date.now().toString() + '-ai',
        text: aiResponseText,
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Failed to get AI response:', error);
      const errorMessage: Message = {
        id: Date.now().toString() + '-error',
        text: "I'm sorry, I'm having trouble connecting. Please try again later.",
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMinimized = () => {
    setIsMinimized(!isMinimized);
  };
  
  if (!isOpen) {
    return null;
  }

  if (isMinimized) {
    if (!welcomeMessageDismissed) {
      return (
        <Button
          onClick={() => {
            setWelcomeMessageDismissed(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-4 right-4 rounded-full w-auto h-16 shadow-lg z-50 px-6"
        >
          <MessageSquare className="h-8 w-8 mr-4" />
          <span className="text-base">{welcomeMessage}</span>
        </Button>
      );
    }
    return (
        <Button
          onClick={toggleMinimized}
          className="fixed bottom-4 right-4 rounded-full w-16 h-16 shadow-lg z-50"
        >
          <MessageSquare className="h-8 w-8" />
        </Button>
      )
  }

  return (
    <Card
      className={cn(
        'fixed bottom-4 right-4 z-50 shadow-lg w-[380px] h-[550px] flex flex-col transition-all duration-300'
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between p-3 bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center gap-2">
          <Bot className="h-6 w-6" />
          <CardTitle className="text-lg">AI Assistant</CardTitle>
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={toggleMinimized}
          >
            <Minus className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex gap-2',
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.sender === 'ai' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      <Bot size={20} />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'rounded-lg px-3 py-2 max-w-[80%]',
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                {message.sender === 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot size={20} />
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-lg px-3 py-2 bg-muted">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 bg-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-foreground rounded-full animate-bounce"></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              autoComplete="off"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
