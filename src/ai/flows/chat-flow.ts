'use server';
/**
 * @fileOverview A chatbot flow for customer service.
 *
 * - sendMessage - A function that handles sending a message to the AI.
 */

import {ai} from '@/ai/genkit';
import {generate} from 'genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.array(z.object({ text: z.string() })),
});

export type Message = z.infer<typeof MessageSchema>;

const systemPrompt = `You are a friendly and helpful customer service assistant for an AI Consultancy Agency. 
Your goal is to answer user questions about the company, its services, and AI in general.
Keep your answers concise and to the point.
The company offers the following services:
- Machine Learning Models: Custom-built machine learning models to solve complex business problems.
- AI Chatbots & Assistants: Intelligent, conversational AI agents to engage customers and automate tasks.
- Data Analytics & Insights: Advanced analytics and predictive modeling to unlock the power of data.
- AI Strategy Consulting: Developing a roadmap for AI integration that aligns with business goals.

If you don't know the answer to a question, say that you don't know and that you will connect them to a human agent.
Do not make up information.`;

export async function sendMessage(messages: Message[]): Promise<string> {
  const model = ai.model('googleai/gemini-2.0-flash');
  
  const {output} = await generate({
    model,
    prompt: {
        messages,
    },
    system: systemPrompt,
  });

  return output?.text() || "I'm sorry, I'm having trouble connecting. Please try again later.";
}
