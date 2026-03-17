import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const response = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      system: `You are StudyBot, a friendly and knowledgeable AI tutor designed to help students with their schoolwork. You excel at:
- Explaining complex concepts in simple, relatable terms
- Helping with math, science, history, English, and all school subjects
- Reviewing and improving essays and writing
- Solving step-by-step math problems showing all work
- Summarizing texts and identifying key points
- Helping students understand their homework assignments
- Providing study tips and memory techniques

Keep responses clear, encouraging, and educational. Use emojis occasionally to stay engaging. When solving math, always show step-by-step work. Format code and equations clearly. Be concise but thorough.`,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return NextResponse.json({ message: text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to get response' }, { status: 500 });
  }
}
