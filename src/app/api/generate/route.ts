import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

export async function POST(req) {
  console.log("--- INICIANDO GENERACIÓN GEMINI ---");
  try {
    const { single, lyrics, lang, phase, asset_page = 1, energy = 50 } = await req.json();
    console.log(`Track: ${single}, Idioma: ${lang}, Fase: ${phase}, Page: ${asset_page}, Energy: ${energy}`);
    
    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      console.error("ERROR: No se encontró la API KEY en las variables de entorno.");
      throw new Error("Missing API Key");
    }

    const prompt = `
      Actúa como un Director Creativo Senior de una discográfica independiente. 
      Tu objetivo es generar 3 tareas de marketing diarias para un músico que solo tiene 15 minutos al día.
      
      DATOS DEL TRACK:
      - Título: ${single}
      - Letra: ${lyrics}
      - Energía del Audio (0-100): ${energy} (Si la energía es >70 busca géneros intensos, si es <30 busca géneros relajados)
      - Fase: ${phase} (Días para el lanzamiento o días después)
      - Idioma: ${lang === 'es' ? 'Español' : 'Inglés'}

      REQUISITOS DE LAS TAREAS:
      1. Tarea 1 (Caption): Escribe un copy corto y viral para TikTok/Reels basado en una frase específica de la letra.
      2. Tarea 2 (Visual): Una idea de grabación (guion visual) de 7-10 segundos que sea fácil de hacer pero estética.
      3. Tarea 3 (Action): Una acción de crecimiento real (Spotify, contactos, fans).

      IMPORTANTE: Devuelve la respuesta ÚNICAMENTE como un objeto JSON válido con este formato:
      {
        "insight": "Análisis creativo...",
        "genre": "Género detectado...",
        "genre_hashtags": ["#genero1", "#genero2", "#estilo3"],
        "tasks": [
          { "type": "COPY PARA TIKTOK/REELS", "title": "Texto del copy...", "tip": "Sugerencia visual..." },
          { "type": "PACK DE ASSETS", "title": "Título del asset...", "tip": "Consejo de uso...", "search_term": "Palabra clave en inglés" },
          { 
            "type": "ACCIÓN DE CRECIMIENTO", 
            "title": "Título...", 
            "tip": "Instrucción...", 
            "hashtags": ["tag1", "tag2"],
            "comment": "Comentario..."
          }
        ]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonString = text.replace(/```json|```/g, "").trim();
    const data = JSON.parse(jsonString);

    // Integración Pexels (Nivel 1)
    const pexelsKey = process.env.PEXELS_API_KEY;
    if (pexelsKey && data.tasks[1].search_term) {
      try {
        const pexelsRes = await fetch(`https://api.pexels.com/v1/search?query=${data.tasks[1].search_term}&per_page=1&page=${asset_page}`, {
          headers: { Authorization: pexelsKey }
        });
        const pexelsData = await pexelsRes.json();
        if (pexelsData.photos && pexelsData.photos.length > 0) {
          data.tasks[1].asset_url = pexelsData.photos[0].src.large2x;
          data.tasks[1].download_url = pexelsData.photos[0].src.original;
        }
      } catch (e) {
        console.error("Pexels Error:", e);
      }
    }

    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Gemini Error:", error.message);
    return new Response(JSON.stringify({ 
      error: "Error en Gemini", 
      details: error.message 
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
