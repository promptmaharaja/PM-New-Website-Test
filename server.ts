import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const STYLE_MODIFIERS: Record<string, string> = {
  photorealistic:
    "Photorealistic 8k DSLR photography, natural studio lighting, sharp focus, subtle depth of field, rich color accuracy.",
  cinematic:
    "Cinematic anamorphic 35mm film frame, atmospheric depth, dramatic balanced contrast, professional color grading.",
  "indian-editorial":
    "Contemporary Indian editorial fashion photography, natural sunlight, crisp textures, authentic cultural elegance.",
  "studio-portrait":
    "Clean modern studio portrait lighting, soft diffused key light, smooth gradient backdrop, 85mm prime lens.",
  "3d-render":
    "Clean high-end 3D isometric studio render, smooth tactile materials, soft global illumination, crisp edges.",
  watercolor:
    "Expressive modern watercolor and gouache editorial illustration on textured cold-press cotton paper, vibrant wash.",
};

const ASPECT_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "1:1": { width: 1024, height: 1024 },
  "4:3": { width: 1024, height: 768 },
  "3:4": { width: 768, height: 1024 },
  "16:9": { width: 1280, height: 720 },
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/enhance-prompt", async (req, res) => {
    try {
      const { prompt, style } = req.body as { prompt?: string; style?: string };
      const trimmed = typeof prompt === "string" ? prompt.trim() : "";
      if (!trimmed) {
        res.status(400).json({ error: "Please enter a prompt idea to enhance." });
        return;
      }

      const styleHint = style && STYLE_MODIFIERS[style] ? STYLE_MODIFIERS[style] : "";
      const ai = getGeminiClient();
      if (!ai) {
        res.json({
          enhancedPrompt: `${trimmed}, ${styleHint || "photorealistic 8k photography, natural balanced lighting, crisp focus"}`,
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Rewrite and expand this AI image generation prompt into a vivid, detailed, production-ready prompt under 90 words. Keep the user's core subject intact and describe composition, lighting, lens, mood, and colors cleanly without any meta-commentary or markdown.\n\nUser prompt: "${trimmed}"\nTarget aesthetic: ${styleHint || "Clean modern photography"}`,
        config: {
          systemInstruction:
            "You are an expert visual prompt engineer for Prompt Maharaja. Return only the final enhanced image prompt text as a single clean paragraph.",
        },
      });

      const enhanced = response.text?.trim();
      res.json({
        enhancedPrompt:
          enhanced ||
          `${trimmed}, ${styleHint || "photorealistic 8k photography, natural balanced lighting"}`,
      });
    } catch {
      const { prompt, style } = req.body as { prompt?: string; style?: string };
      const trimmed = typeof prompt === "string" ? prompt.trim() : "";
      const styleHint = style && STYLE_MODIFIERS[style] ? STYLE_MODIFIERS[style] : "";
      res.json({
        enhancedPrompt: `${trimmed}, ${styleHint || "photorealistic 8k photography, natural balanced lighting"}`,
      });
    }
  });

  app.post("/api/generate-image", (req, res) => {
    const { prompt, style, aspectRatio } = req.body as {
      prompt?: string;
      style?: string;
      aspectRatio?: string;
    };

    const trimmed = typeof prompt === "string" ? prompt.trim() : "";
    if (!trimmed) {
      res.status(400).json({ error: "Please enter a prompt before generating." });
      return;
    }

    const dims =
      (aspectRatio && ASPECT_DIMENSIONS[aspectRatio]) || ASPECT_DIMENSIONS["4:3"];
    const styleSuffix =
      style && STYLE_MODIFIERS[style] ? `, ${STYLE_MODIFIERS[style]}` : "";
    const finalPrompt = `${trimmed}${styleSuffix}`;
    const seed = Math.floor(Math.random() * 1_000_000);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      finalPrompt
    )}?width=${dims.width}&height=${dims.height}&nologo=true&seed=${seed}`;

    res.json({
      imageUrl,
      promptUsed: finalPrompt,
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Prompt Maharaja server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server failed to start:", err);
  process.exit(1);
});
