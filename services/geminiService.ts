import { GoogleGenAI } from "@google/genai";
import axios from "axios";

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
      model: "gemma-3-27b-it",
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

// geminiService.ts

// XÓA dòng này: import { InferenceClient } from "@huggingface/inference";

/**
 * Tạo ảnh Mascot sử dụng Pollinations.ai (Miễn phí, không cần key)
 * Model mặc định của Pollinations đủ nhanh và đẹp cho phong cách chibi.
 */
export const generateMascotImage = async (prompt: string): Promise<string> => {
  try {
    console.log("Generating mascot with prompt:", prompt);

    // 1. Bổ sung thêm một vài từ khóa để định hình phong cách Chibi đơn giản
    // giúp ảnh ra đúng ý hơn trên các model thông thường.
    const refinedPrompt = `${prompt}, cute chibi style, simple vector art, flat color, white background`;

    // Encode prompt để đưa vào URL
    const encodedPrompt = encodeURIComponent(refinedPrompt);

    // Tạo số random (seed) để mỗi lần nhấn nút là ra một ảnh khác nhau
    const seed = Math.floor(Math.random() * 1000000);

    // 2. Tạo URL gọi đến Pollinations.ai
    // - nologo=true: Bỏ logo của Pollinations
    // - seed=...: Để tạo ảnh ngẫu nhiên
    // - width/height=512: Kích thước vuông chuẩn
    // Không cần tham số model=flux, để nó tự dùng model mặc định cho nhanh.
    const url = `https://gen.pollinations.ai/image/${refinedPrompt}?seed=${seed}&width=512&height=512`;

    // 3. Fetch ảnh về dưới dạng Blob (Binary Large Object)
    const response = await axios.get(url, {
      responseType: 'blob'
    });

    if (response.status !== 200) {
      console.log(response)
      throw new Error(`Pollinations API Error: ${response.statusText}`);
    }
    console.log(response)
    const blob = response.data;

    // 4. Chuyển đổi Blob sang dạng Base64 Data URL
    // Bước này QUAN TRỌNG để tránh lỗi CORS khi dùng thư viện html-to-image để tải thiệp về sau này.
    // Sử dụng FileReader là cách chuẩn trên trình duyệt (thay vì Buffer của Node.js)
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result); // Trả về chuỗi data:image/jpeg;base64,...
        } else {
          reject(new Error('Failed to convert image to base64 string'));
        }
      };
      reader.onerror = () => {
        reject(new Error('Error reading image blob'));
      };
      // Bắt đầu đọc blob dưới dạng Data URL
      reader.readAsDataURL(blob);
    });

  } catch (error) {
    console.error("Mascot Generation Error:", error);
    // Ném lỗi ra ngoài để App.tsx bắt được và hiện thông báo
    throw error;
  }
};

// ... giữ nguyên các hàm khác như generateWittyWish, editCardImage ...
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
