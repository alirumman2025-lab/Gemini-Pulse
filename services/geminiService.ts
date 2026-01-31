
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ModelType } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async *streamChat(model: ModelType, history: { role: string; parts: { text: string }[] }[]) {
    const chat = this.ai.chats.create({
      model: model,
      config: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      },
    });

    const lastMessage = history[history.length - 1];
    const previousHistory = history.slice(0, history.length - 1);
    
    // We handle history manually for more control
    const responseStream = await chat.sendMessageStream({
      message: lastMessage.parts[0].text
    });

    for await (const chunk of responseStream) {
      const c = chunk as GenerateContentResponse;
      yield c.text || "";
    }
  }

  async generateTitle(prompt: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize this user prompt into a short, catchy 3-5 word title for a chat thread. Return ONLY the title text. Prompt: "${prompt}"`,
      });
      return response.text?.trim() || "New Chat";
    } catch (e) {
      return "New Chat";
    }
  }
}

export const gemini = new GeminiService();
