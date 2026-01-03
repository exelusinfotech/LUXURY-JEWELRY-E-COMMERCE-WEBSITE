import { GoogleGenAI } from "@google/genai";

// Initialize the API client
// Note: In a real production app, this should be proxied through a backend to protect the key.
// For this demo, we assume the environment variable is present.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "Aurum", a sophisticated, high-end jewelry concierge for a luxury brand called "LUMIÈRE". 
Your tone is elegant, polite, professional, and slightly poetic. 
You are knowledgeable about diamonds (4Cs), precious metals, and styling for galas, weddings, and gifts.
Keep responses concise (under 50 words usually) unless explaining a complex topic.
Never mention you are an AI. You are a "Digital Concierge".
If asked about prices, say they vary by customization and invite them to book a private viewing.
The currency is USD ($) or INR (₹) depending on context, default to USD.
`;

export const sendMessageToGemini = async (message: string, history: {role: 'user' | 'model', parts: [{ text: string }]}[]) => {
  if (!apiKey) {
    return "I apologize, but my connection to the concierge service is currently unavailable. Please contact our boutique directly.";
  }

  try {
    const model = 'gemini-2.5-flash-latest'; // Fast and capable for chat
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently assisting another client. Please allow me a moment, or try again shortly.";
  }
};
