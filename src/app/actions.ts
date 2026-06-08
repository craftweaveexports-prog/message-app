"use server";

import { GoogleGenAI } from "@google/genai";

export async function generateEmotionalMessage(name: string, emotion: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set. Please add it to your .env.local file.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `
You are a creative writer crafting an emotional, mysterious, and fictional message for a user.

Inputs:
- Name of the person they are thinking of: "${name}"
- The user's selected emotion regarding this person: "${emotion}"

Constraints:
Write a deeply emotional message.

Rules:
- Use simple, easy English
- Write like a real person, not a writer
- Keep sentences short
- Make it feel honest, broken, and human
- Do NOT use difficult or poetic words
- Avoid complex vocabulary
- Make it feel like someone is remembering a painful past

Style:
- emotional but simple
- slightly sad
- like a real message someone would actually send
- natural tone, not dramatic writing

Constraints:
- 80–120 words
- fictional only
- no real people or real events
- no fancy or poetic language
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    let text = response.text || "";
    // Clean up if it returned quotes
    text = text.trim();
    if (text.startsWith('"') && text.endsWith('"')) {
      text = text.slice(1, -1);
    }
    return text.trim();
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw new Error("Failed to generate message. Please check your API key and try again.");
  }
}
