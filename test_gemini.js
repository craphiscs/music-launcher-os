const { GoogleGenerativeAI } = require('@google/generative-ai');

async function checkModels() {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
  if (!apiKey) {
    console.error("No API KEY found in .env.local");
    return;
  }
  
  console.log("API Key loaded (length):", apiKey.length);
  
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (!response.ok) {
      console.error("HTTP Error:", response.status, response.statusText);
      const text = await response.text();
      console.error("Body:", text);
      return;
    }
    const data = await response.json();
    console.log("Available models:");
    data.models.forEach(m => {
      console.log(`- ${m.name} (Methods: ${m.supportedGenerationMethods.join(', ')})`);
    });
  } catch (error) {
    console.error("Fetch Error:", error);
  }
}

checkModels();
