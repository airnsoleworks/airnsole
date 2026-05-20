
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIPostSuggestions = async (interests: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 3 short, thought-provoking social post ideas for a person interested in: ${interests.join(', ')}. Keep it tech-forward and philosophical. Return JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });
    // Safely handle potential undefined response.text
    return JSON.parse(response.text || '{"suggestions": []}').suggestions;
  } catch (error) {
    console.error("Gemini Error:", error);
    return ["What's the future of decentralized collaboration?", "Design is not how it looks, but how it works.", "Why do we keep building tools that distract us?"];
  }
};

export const getConnectionReason = async (user1Bio: string, user2Bio: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User A Bio: ${user1Bio}. User B Bio: ${user2Bio}. Why should these two people connect? Give a one-sentence "Vibe Match" reason.`,
    });
    // Ensure we always return a string as response.text is string | undefined
    return response.text || "You both share a passion for building future-focused products.";
  } catch (error) {
    return "You both share a passion for building future-focused products.";
  }
};