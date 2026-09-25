import { GoogleGenAI } from "@google/genai";

const MODELS = [
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
];

export async function generateGeminiText(
  prompt: string,
  json = false
) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_NOT_CONFIGURED");
  }

  const ai = new GoogleGenAI({ apiKey });

  let lastError: unknown;

  for (const model of MODELS) {
    try {
      console.log(`Trying Gemini model: ${model}`);

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: json
          ? { responseMimeType: "application/json" }
          : undefined,
      });

      if (!response.text) {
        throw new Error("GEMINI_EMPTY_RESPONSE");
      }

      console.log(`Gemini model succeeded: ${model}`);

      return response.text;

    } catch (error) {
      lastError = error;

      console.error(`Gemini model failed: ${model}`, error);
    }
  }

  throw lastError;
}