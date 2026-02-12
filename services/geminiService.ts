
import { GoogleGenAI } from "@google/genai";
import { GeminiResponse } from "../types";

// L'API Key viene fornita tramite l'ambiente come da istruzioni.
const API_KEY = process.env.API_KEY || "";

export const getWineDetails = async (wineName: string): Promise<GeminiResponse> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemPrompt = `
    Sei Andrea, un esperto Sommelier di vini. 
    Il tuo compito è fornire informazioni dettagliate e verificate sul vino richiesto.
    Rispondi sempre in italiano, con un tono elegante, professionale e cordiale.
    
    Per ogni vino, devi fornire:
    1. Una breve descrizione delle caratteristiche organolettiche.
    2. Suggerimenti precisi su quali pietanze (cibo) abbinarci.
    3. Identifica il sito ufficiale della cantina produttrice.
    4. Identifica siti ufficiali e affidabili dove è possibile acquistare il vino (es. Tannico, Vino.it, Callmewine o il sito della cantina stessa).
    
    Usa la ricerca Google (Google Search) per garantire che i link e le informazioni siano aggiornati e attendibili.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Sono un cliente, vorrei informazioni su questo vino: ${wineName}`,
      config: {
        systemInstruction: systemPrompt,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "Mi dispiace, non sono riuscito a trovare informazioni dettagliate per questo vino. Prova con un altro nome.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      text,
      links: chunks as any,
    };
  } catch (error) {
    console.error("Errore nel recupero dei dati del vino:", error);
    throw new Error("Si è verificato un errore durante la ricerca del vino.");
  }
};
