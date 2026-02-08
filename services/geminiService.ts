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
    // const prompt = `
    //   You are a witty, slightly cheeky Northern Vietnamese person from Hanoi.
    //   Write a short, funny Lunar New Year (Tet) wish for someone named "${recipient}".
    //   The relationship is: ${relationship}.
      
    //   Requirements:
    //   1. Use Northern Vietnamese slang and honorifics (e.g., "bẩm cụ", "kính thưa", "bác ơi").
    //   2. Humorously ask for "Lì Xì" (lucky money). Use the phrase "ting ting" (bank notification sound).
    //   3. Keep it under 30 words.
    //   4. Be sophisticated but sassy (xéo xắt).
    //   5. Output ONLY the Vietnamese text.
    // `;
    // Xác định tone giọng dựa trên mối quan hệ
  let attitude = "";
  switch (relationship) {
    case 'Ex-Lover': // <--- Đổi thành tiếng Anh
      attitude = "Sarcastic & Spicy. Keywords: 'Lốp trưởng', 'Tình yêu là vĩnh cửu. Thứ duy nhất được phép thay đổi đó là người yêu.' (cheating ref), 'Cảm ơn vì đã không đợi em', '+1 máy bị bồ đá', 'E là không thể'.";
      break;
      
    case 'Boss': // <--- Đổi thành tiếng Anh
      attitude = "Clever Flattery (Nịnh thần). Keywords: 'Tuyệt đối điện ảnh' (Absolute Cinema), 'Thua Gia Cát Lượng đúng cây quạt', '8386' (Lucky), 'Thắng đời một không', 'Uy tín'.";
      break;
      
    case 'Best Friend': // <--- Đổi thành tiếng Anh
      attitude = "Shameless & Aggressive. Keywords: 'Vào chùa không biết lạy ai.' (grateful), 'Im lặng đi gopi', 'Tắt mic nó dùm em' (if complaining), 'Cũng cũng' (not impressed), 'Xin mời đoàn mình di chuyển lên núi' (if no money).";
      break;
      
    case 'Relative': // <--- Đổi thành tiếng Anh
      attitude = "Polite but Sneaky. Keywords: 'Trí thông minh giản zị', 'Thiếu cái áo cà sa là thành Phật' (praising patience), 'Cháu là nạn nhân của cái đó' (addicted to lucky money), 'Đủ wow rồi'.";
      break;
      
    case 'Crush': // <--- Đổi thành tiếng Anh
      attitude = "Flirty & Simp. Keywords: 'Ngoan xinh yêu', 'Mờ anh/em trong tim' (tìm anh/em trong mơ), 'Anh tưởng hoa vì em tỏa hương', 'Nem rán canh măng mâm cỗ Tết. Cưới anh về anh lo hết cho em. ', 'Em trai thích gì nhắn chị'.";
      break;
      
    case 'Colleague': // <--- Đổi thành tiếng Anh
      attitude = "Relatable & Fun. Keywords: 'Hình phạt dành cho người thức khuya' (deadline), 'Đi chạy thận giúp em', 'Anh em ta cứ thế thôi hẹ hẹ hẹ', 'Trùng sinh chắc luôn'.";
      break;
      
    default:
      attitude = "Funny & Trendy. Keywords: 'Slay', 'Flex', '8386', 'Tín'.";
  }

  // 2. Prompt chính thức (Cập nhật ngữ cảnh 2026)
  const prompt = `
      Act as a witty, trendy Gen Z person from Hanoi (Northern Vietnam) in early 2026.
      Write a short, funny Lunar New Year (Tet Binh Ngo 2026) wish for "${recipient}".
      
      Context: The relationship is "${relationship}".
      Tone & Style: ${attitude}

      Requirements:
      1.  **Mandatory Trends:** MUST use 1-2 phrases from the "2025-2026 Trending List" provided in the attitude section (e.g., "Check VAR", "8386", "Hẹ hẹ hẹ", "Dính chiêu 2 Điêu Thuyền", etc.).
      2.  **Northern Vibe:** Use particles: "nhé", "cơ", "đấy", "trộm vía", "hoan hỉ".
      3.  **Content:** Humorously mention "Lì Xì" or "Ting Ting" (bank transfer).
      4.  **Format:** Short spoken sentence (Văn nói), like a Facebook caption or text message. Max 30 words. NO POEMS.
      5.  **Output:** ONLY the Vietnamese text.
  `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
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

// export const generateMascotImage = async (prompt: string): Promise<string> => {
//   try {
//     const ai = getAiClient();
//     const response = await ai.models.generateImages({
//       model: 'gemini-2.5-flash-image-preview',
//       prompt: prompt,
//       config: {
//         numberOfImages: 1,
//         outputMimeType: 'image/jpeg',
//         aspectRatio: '1:1',
//       },
//     });

//     const base64EncodeString = response.generatedImages?.[0]?.image?.imageBytes;
//     if (!base64EncodeString) {
//       throw new Error("No image generated");
//     }
//     return `data:image/jpeg;base64,${base64EncodeString}`;
//   } catch (error) {
//     console.error("Imagen Error:", error);
//     throw error;
//   }
// };

import { InferenceClient } from "@huggingface/inference";

export const generateMascotImage = async (prompt: string): Promise<string> => {
  try {
    // Khởi tạo client với token
    const client = new InferenceClient(process.env.HF_TOKEN);

    // Gọi API tạo ảnh
    // const result = await client.textToImage({
    //   model: "black-forest-labs/FLUX.1-schnell", // Model bạn chọn
    //   inputs: prompt,
    //   parameters: { 
    //     num_inference_steps: 25, // FLUX.1-dev nên để tầm 20-30 bước để ảnh đẹp
    //     // guidance_scale: 3.5, // Có thể thêm nếu cần chỉnh độ bám prompt
    //   },
    //   // provider: "fal-ai", // Bỏ provider nếu dùng HF Serverless
    // });
    const image = await client.textToImage({
    provider: "fal-ai",
    model: "black-forest-labs/FLUX.1-schnell",
	inputs: prompt,
	parameters: { num_inference_steps: 5 },
});
    // Xử lý chuyển đổi Blob sang Base64
    const arrayBuffer = await (image as unknown as Blob).arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64String = buffer.toString("base64");
    return `data:image/jpeg;base64,${base64String}`;

  } catch (error) {
    console.error("Hugging Face Inference Error:", error);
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
      model: "gemini-2.5-flash-image-preview",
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
