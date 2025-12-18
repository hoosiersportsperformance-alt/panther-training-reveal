import { GoogleGenAI } from "@google/genai";

export const generateMotivationalMessage = async (recipientName: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key not found, returning fallback message.");
      return `Welcome to the Panther family, ${recipientName}. Unleash your potential.`;
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      Write a short, intense, cinematic, and motivational welcome message for a gym gift certificate recipient named "${recipientName}".
      Theme: "Panther Training", "Unleash the Beast", "We are together".
      Tone: Serious, epic, encouraging. 
      Length: Maximum 2 sentences.
      Do not use emojis.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || `Welcome to the pride, ${recipientName}. Time to hunt.`;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Welcome to the pride, ${recipientName}. Time to hunt.`;
  }
};