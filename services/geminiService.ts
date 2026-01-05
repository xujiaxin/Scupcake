
import { GoogleGenAI, Type } from "@google/genai";
import { DailyRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDailyRecommendation = async (): Promise<DailyRecommendation> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a creative and cute 'Cupcake of the Day'. Be whimsical and imaginative!",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            flavorProfile: { type: Type.STRING },
            secretIngredient: { type: Type.STRING },
            price: { type: Type.NUMBER }
          },
          required: ["name", "description", "flavorProfile", "secretIngredient", "price"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback recommendation
    return {
      name: "Starlight Sprinkle",
      description: "A magical vanilla bean cupcake topped with edible gold stars and cosmic glitter.",
      flavorProfile: "Sweet & Shimmery",
      secretIngredient: "Edible Pixie Dust",
      price: 5.50
    };
  }
};
