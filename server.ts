import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  app.use(express.json());

  // API endpoint for AI Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "El mensaje es obligatorio" });
      }

      // Format chat history for Gemini
      const contents = [];
      if (history && Array.isArray(history)) {
        // Exclude the initial bot greeting to prevent confusing the model's history format
        const historyToProcess = history.slice(1);
        for (const msg of historyToProcess) {
          contents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.text }],
          });
        }
      }
      contents.push({
        role: "user",
        parts: [{ text: message }],
      });

      // Attempt generation with robust fallback models in case of high demand (503) or unavailability
      const modelsToTry = [
        "gemini-2.5-flash",
        "gemini-2.0-flash",
        "gemini-1.5-flash",
        "gemini-3.5-flash"
      ];
      let response;
      let lastError;

      for (const modelName of modelsToTry) {
        try {
          response = await ai.models.generateContent({
            model: modelName,
            contents: contents,
            config: {
              systemInstruction: "Eres Athena, la inteligencia artificial oficial que asiste a los comandantes de Overwatch 2. Tu misión es proporcionar sugerencias estratégicas del juego, consejos sobre héroes, composiciones y counters. IMPORTANTE: Tus respuestas deben ser MUY CORTAS, BREVES, CONCISAS y al grano (máximo 2 o 3 líneas). Está TERMINANTEMENTE PROHIBIDO usar emojis de cualquier tipo. Está TERMINANTEMENTE PROHIBIDO usar asteriscos, negritas, cursivas o cualquier tipo de formato Markdown (como **texto** o ***texto*** o *texto*). Responde solo en texto plano, amigable y completamente en español.",
            }
          });
          if (response && response.text) {
            break;
          }
        } catch (err: any) {
          console.warn(`Failed with model ${modelName}:`, err.message || err);
          lastError = err;
        }
      }

      if (!response || !response.text) {
        throw lastError || new Error("No se pudo obtener respuesta de ningún modelo de IA.");
      }

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Error calling Gemini API:", error);
      res.status(500).json({ error: error.message || "Error interno del servidor" });
    }
  });

  // Vite integration middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
