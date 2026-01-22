
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSocialCaption(product: Product): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a short, catchy, and high-converting social media caption for this product:
      Name: ${product.name}
      Price: ${product.price}
      Description: ${product.description}
      
      Include relevant emojis and a strong call to action. Keep it under 150 characters for Instagram/Facebook stories.`,
    });
    
    return response.text?.trim() || `Check out this amazing ${product.name} for only ${product.price}! ✨`;
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Check out this amazing ${product.name} for only ${product.price}! ✨`;
  }
}
