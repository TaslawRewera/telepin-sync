
import { GoogleGenAI, Type } from "@google/genai";

// Use process.env.API_KEY directly in the GoogleGenAI instance initialization.
export const optimizeForPinterest = async (postText: string, imageUrl: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      {
        parts: [
          { text: `Analyze this Telegram post and generate a Pinterest-optimized title, description, and 5 relevant tags. 
          The description should be engaging and include relevant keywords for SEO.
          Telegram Content: "${postText}"` },
          { inlineData: { mimeType: 'image/jpeg', data: await fetchImageAsBase64(imageUrl) } }
        ]
      }
    ],
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Pinterest title' },
          description: { type: Type.STRING, description: 'Pinterest description' },
          tags: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: '5 relevant tags'
          }
        },
        required: ['title', 'description', 'tags']
      }
    }
  });

  return JSON.parse(response.text);
};

async function fetchImageAsBase64(url: string): Promise<string> {
  // Since we can't easily fetch external URLs due to CORS in some contexts, 
  // we'll return a placeholder or handle the error gracefully.
  // In a real app, you'd use a proxy or your own backend.
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    // Return a default small base64 for demo purposes if fetch fails
    return "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  }
}
