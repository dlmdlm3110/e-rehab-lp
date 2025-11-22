import { GoogleGenAI } from "@google/genai";

/**
 * Generates a sample SNS post based on a topic using Gemini.
 * This serves as a "Demo" on the landing page to show the bot's capability.
 */
export const generateSamplePost = async (topic: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return "APIキーが設定されていません。デモ機能を使用するにはAPIキーが必要です。";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        あなたはリハビリテーション施設「e-リハ」のSNS担当者です。
        以下のトピックについて、InstagramやFacebookに投稿するための、親しみやすく、専門性も感じる短い文章を作成してください。
        
        トピック: ${topic}
        
        条件:
        - 絵文字を適度に使用して明るい雰囲気にする
        - ハッシュタグを3つ提案する
        - 読者が「なるほど」と思うような健康・リハビリ豆知識を含める
        - 200文字程度でまとめる
      `,
    });

    return response.text || "申し訳ありません。生成に失敗しました。もう一度お試しください。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "エラーが発生しました。しばらく待ってから再度お試しください。";
  }
};