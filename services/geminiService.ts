import { GoogleGenAI, Type, FunctionDeclaration, Modality } from "@google/genai";

// Helper to get the AI client
const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Helper for Paid Key Selection (Veo, Pro Image, etc.)
export const ensurePaidApiKey = async (): Promise<boolean> => {
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      try {
        await window.aistudio.openSelectKey();
        return await window.aistudio.hasSelectedApiKey();
      } catch (e) {
        console.error("Error selecting key:", e);
        return false;
      }
    }
    return true;
  }
  return !!process.env.API_KEY; // Fallback for dev env if not in window context
};

/**
 * General Text Analysis / Chat
 */
export const generateText = async (prompt: string, model: string = 'gemini-2.5-flash') => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });
  return response.text;
};

/**
 * Deep Analysis using Thinking Mode
 */
export const generateThinkingAnalysis = async (prompt: string) => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      thinkingConfig: { thinkingBudget: 16000 } // Allocate thinking budget
    }
  });
  return response.text;
};

/**
 * Search Grounding (Procurement/Market Data)
 */
export const searchMarketData = async (query: string) => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: query,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

/**
 * Maps Grounding (Distribution/Logistics)
 */
export const findNearbyLogistics = async (query: string, lat: number, lng: number) => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: query,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

/**
 * Image Generation (Design Studio / Marketing)
 */
export const generateDesignImage = async (prompt: string, size: "1K" | "2K" = "1K") => {
  await ensurePaidApiKey(); // Paid feature
  // Re-init client to ensure key is picked up
  const ai = getAiClient(); 
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};

/**
 * Vision Analysis (QC Defect Detection)
 */
export const analyzeDefectImage = async (base64Image: string, prompt: string) => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image
          }
        },
        { text: prompt }
      ]
    }
  });
  return response.text;
};

/**
 * Video Generation (Retail Marketing)
 */
export const generatePromoVideo = async (prompt: string) => {
  await ensurePaidApiKey();
  const ai = getAiClient();
  
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });

  // Polling
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    operation = await ai.operations.getVideosOperation({operation: operation});
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) throw new Error("Video generation failed");
  
  // Fetch with key
  const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};

/**
 * TTS (Announcements)
 */
export const generateAnnouncement = async (text: string) => {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: text }] }],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Fenrir' }, // Deep industrial voice
                },
            },
        },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
        return `data:audio/mp3;base64,${base64Audio}`;
    }
    return null;
}
