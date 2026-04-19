
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { LUCAS_SYSTEM_PROMPT } from "../constants";
import { Message, Role } from "../types";

export class LucasChatService {
  /**
   * Gửi tin nhắn đến mô hình Gemini và trả về phản hồi dạng stream.
   * Khởi tạo lại Instance ngay trước khi gọi để đảm bảo dùng API Key mới nhất.
   */
  async *sendMessageStream(message: string, history: Message[]) {
    try {
      // Luôn tạo instance mới để lấy key mới nhất từ môi trường
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: LUCAS_SYSTEM_PROMPT,
          temperature: 0.9,
          topP: 0.95,
          // Vô hiệu hóa thinking để tiết kiệm quota và tăng tốc độ phản hồi 
          // (giảm số lượng token tiêu thụ mỗi request)
          thinkingConfig: { 
            thinkingBudget: 0 
          }
        },
        history: history.map(m => ({
          role: m.role === Role.MODEL ? 'model' : 'user',
          parts: [{ text: m.text }]
        })),
      });

      const result = await chat.sendMessageStream({ message });
      
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    } catch (error: any) {
      console.error("Gemini API Error Detail:", error);
      
      // Chuyển đổi lỗi sang chuỗi để kiểm tra nội dung (xử lý cả object và string)
      const errorString = typeof error === 'string' ? error : (error.message || JSON.stringify(error));
      
      // Kiểm tra các mã lỗi liên quan đến Quota hoặc Key
      if (
        errorString.includes("429") || 
        errorString.includes("RESOURCE_EXHAUSTED") || 
        errorString.includes("not found") ||
        errorString.includes("quota")
      ) {
        throw new Error("Hết hạn mức rồi. Gia Lạc cần bạn đổi sang một 'Chìa khóa' (API Key) có tính phí để tiếp tục trò chuyện.");
      }
      
      throw new Error(error.message || "Gia Lạc đang im lặng... (Lỗi kết nối)");
    }
  }
}
