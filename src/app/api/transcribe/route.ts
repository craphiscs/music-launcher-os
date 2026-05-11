import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    
    if (!file) {
      return new Response(JSON.stringify({ error: "No file uploaded" }), { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Audio = buffer.toString("base64");

    const prompt = "Actúa como un transcriptor experto. Transcribe la letra de esta canción. Si es una base instrumental, responde solo con [INSTRUMENTAL]. Devuelve ÚNICAMENTE la letra, sin comentarios adicionales.";

    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Audio,
          mimeType: file.type || "audio/mpeg",
        },
      },
      prompt,
    ]);

    const response = await result.response;
    const text = response.text();

    return new Response(JSON.stringify({ lyrics: text }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Transcription Error:", error.message);
    return new Response(JSON.stringify({ error: "Error transcribiendo", details: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
