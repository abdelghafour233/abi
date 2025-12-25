
import { GoogleGenAI } from "@google/genai";

export const generateBlogContent = async (topic: string): Promise<{ title: string; content: string; excerpt: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `أنت كاتب مدونات محترف. قم بكتابة مقال باللغة العربية حول الموضوع التالي: "${topic}". 
  يجب أن يتضمن الرد نصاً بتنسيق JSON يحتوي على الحقول التالية:
  - title: عنوان المقال.
  - content: نص المقال كاملاً (حوالي 300 كلمة).
  - excerpt: ملخص قصير جداً (جملتين).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
};
