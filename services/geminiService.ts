import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateWittyWish = async (
  recipient: string,
  relationship: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `
      You are a witty, slightly cheeky Northern Vietnamese person from Hanoi.
      Write a short, funny Lunar New Year (Tet) wish for someone named "${recipient}".
      The relationship is: ${relationship}.
      
      Requirements:
      1. Use Northern Vietnamese slang and honorifics (e.g., "bẩm cụ", "kính thưa", "bác ơi").
      2. Humorously ask for "Lì Xì" (lucky money). Use the phrase "ting ting" (bank notification sound).
      3. Keep it under 30 words.
      4. Be sophisticated but sassy (xéo xắt).
      5. Output ONLY the Vietnamese text.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.9,
      }
    });

    return response.text?.trim() || "Chúc mừng năm mới, tiền vào như nước!";
  } catch (error) {
    console.error("Gemini Text Error:", error);
    return "Năm mới vui vẻ, nhớ lì xì nhé! (AI đang bận ăn Tết)";
  }
};

export const generateMascotImage = async (prompt: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    const base64EncodeString = response.generatedImages?.[0]?.image?.imageBytes;
    if (!base64EncodeString) {
      throw new Error("No image generated");
    }
    return `data:image/jpeg;base64,${base64EncodeString}`;
  } catch (error) {
    console.error("Imagen Error:", error);
    throw error;
  }
};

export const editCardImage = async (
  imageBase64: string,
  prompt: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Remove header if present
    const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/, "");

    const fullPrompt = `
      Edit this Lunar New Year card image.
      User instruction: ${prompt}.
      Maintain the red and gold aesthetic of Tet. 
      Try to preserve the QR code readability if possible, but prioritize the artistic style requested.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/png",
              data: cleanBase64,
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
    });

    // Gemini 2.5 Flash Image returns image in parts
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image returned");
  } catch (error) {
    console.error("Gemini Image Error:", error);
    throw error;
  }
};
