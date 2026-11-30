import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  Wand2,
} from "lucide-react";
import { GENERATOR_STYLES, PROMPTS } from "../data/prompts";

interface GeneratorViewProps {
  initialPrompt: string;
  onNotify: (message: string) => void;
}

const ASPECT_RATIOS: Record<string, { width: number; height: number; label: string }> = {
  "1:1": { width: 1024, height: 1024, label: "1:1 Square" },
  "4:3": { width: 1024, height: 768, label: "4:3 Card" },
  "3:4": { width: 768, height: 1024, label: "3:4 Portrait" },
  "16:9": { width: 1280, height: 720, label: "16:9 Wide" },
};

const STYLE_MODIFIERS: Record<string, string> = {
  photorealistic:
    "photorealistic 8k DSLR photography, natural studio lighting, sharp focus, shallow depth of field",
  cinematic:
    "cinematic anamorphic 35mm film still, atmospheric depth, dramatic color grading",
  "indian-editorial":
    "contemporary Indian editorial photography, crisp natural sunlight, authentic cultural details",
  "studio-portrait":
    "clean modern studio portrait lighting, soft key light, smooth gradient backdrop, 85mm lens",
  "3d-render":
    "clean high-end 3D isometric studio render, smooth tactile materials, soft global illumination",
  watercolor:
    "expressive watercolor and gouache editorial illustration on textured cotton paper",
};

const BUSY_RETRY_DELAY_MS = 45_000;
const BUSY_MESSAGE = "Free service is busy, retrying in 45 seconds...";

function verifyImageBlob(blobUrl: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve(img.naturalWidth >= 100 && img.naturalHeight >= 100);
    };
    img.onerror = () => resolve(false);
    img.src = blobUrl;
  });
}

export function GeneratorView({ initialPrompt, onNotify }: GeneratorViewProps) {
  const [prompt, setPrompt] = useState(initialPrompt || PROMPTS[0].prompt);
  const [selectedStyle, setSelectedStyle] = useState(GENERATOR_STYLES[0].id);
  const [aspectRatio, setAspectRatio] = useState("4:3");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [usedPrompt, setUsedPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedLocal, setCopiedLocal] = useState(false);

  const retryTimerRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const clearPendingRetry = useCallback(() => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    return () => {
      clearPendingRetry();
      abortControllerRef.current?.abort();
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, [clearPendingRetry]);

  const handleEnhance = async () => {
    const trimmed = prompt.trim();
    if (!trimmed || isEnhancing) return;
    setIsEnhancing(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/enhance-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed, style: selectedStyle }),
      });
      const data = await res.json();
      if (res.ok && data.enhancedPrompt) {
        setPrompt(data.enhancedPrompt);
        onNotify("Prompt enhanced for studio detail");
        return;
      }
      const modifier = STYLE_MODIFIERS[selectedStyle] || STYLE_MODIFIERS.photorealistic;
      const localEnhanced = trimmed.toLowerCase().includes("8k")
        ? trimmed
        : `${trimmed}, ${modifier}, crisp natural colors, balanced composition`;
      setPrompt(localEnhanced);
      onNotify("Prompt enhanced");
    } catch {
      const modifier = STYLE_MODIFIERS[selectedStyle] || STYLE_MODIFIERS.photorealistic;
      setPrompt(`${trimmed}, ${modifier}, crisp natural colors, balanced composition`);
      onNotify("Prompt enhanced");
    } finally {
      setIsEnhancing(false);
    }
  };

  const runGeneration = useCallback(
    async (rawPrompt: string, styleId: string, ratioId: string) => {
      const trimmed = rawPrompt.trim();
      if (!trimmed) return;

      clearPendingRetry();
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const modifier = STYLE_MODIFIERS[styleId] || "";
      const finalPrompt = modifier ? `${trimmed}, ${modifier}` : trimmed;
      const dims = ASPECT_RATIOS[ratioId] ?? ASPECT_RATIOS["4:3"];
      const randomSeed = Math.floor(Math.random() * 1_000_000_000);
      const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
        finalPrompt
      )}?width=${dims.width}&height=${dims.height}&nologo=true&seed=${randomSeed}`;

      setErrorMsg(null);
      setImageLoaded(false);
      setIsGenerating(true);
      setUsedPrompt(finalPrompt);

      try {
        const res = await fetch(pollinationsUrl, {
          cache: "no-store",
          signal: controller.signal,
        });

        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        const hasLimitHeader =
          Boolean(res.headers.get("retry-after")) ||
          Boolean(res.headers.get("payment-required"));
        const redirectedToLimit =
          res.url.toLowerCase().includes("limit") ||
          res.url.toLowerCase().includes("rate") ||
          res.url.toLowerCase().includes("busy");

        if (
          !res.ok ||
          res.status === 402 ||
          res.status === 429 ||
          res.status === 503 ||
          hasLimitHeader ||
          redirectedToLimit ||
          !contentType.startsWith("image/") ||
          contentType.includes("svg")
        ) {
          throw new Error("POLLINATIONS_BUSY");
        }

        const blob = await res.blob();
        if (blob.size < 5000) {
          throw new Error("POLLINATIONS_BUSY");
        }

        const nextBlobUrl = URL.createObjectURL(blob);
        const isValidImage = await verifyImageBlob(nextBlobUrl);

        if (!isValidImage || controller.signal.aborted) {
          URL.revokeObjectURL(nextBlobUrl);
          if (controller.signal.aborted) return;
          throw new Error("POLLINATIONS_BUSY");
        }

        if (objectUrlRef.current) {
          URL.revokeObjectURL(objectUrlRef.current);
        }
        objectUrlRef.current = nextBlobUrl;

        setGeneratedImage(nextBlobUrl);
        setImageLoaded(true);
        setIsGenerating(false);
        setErrorMsg(null);
        onNotify("Image generated");
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        if (controller.signal.aborted) {
          return;
        }

        if (objectUrlRef.current) {
          URL.revokeObjectURL(objectUrlRef.current);
          objectUrlRef.current = null;
        }
        setGeneratedImage(null);
        setImageLoaded(false);
        setIsGenerating(false);
        setErrorMsg(BUSY_MESSAGE);

        retryTimerRef.current = window.setTimeout(() => {
          retryTimerRef.current = null;
          runGeneration(trimmed, styleId, ratioId);
        }, BUSY_RETRY_DELAY_MS);
      }
    },
    [clearPendingRetry, onNotify]
  );

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;
    runGeneration(prompt, selectedStyle, aspectRatio);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(usedPrompt || prompt);
      setCopiedLocal(true);
      onNotify("Copied");
      setTimeout(() => setCopiedLocal(false), 1800);
    } catch {
      onNotify("Copy failed");
    }
  };

  const handleDownload = async () => {
    if (!generatedImage || isDownloading) return;
    setIsDownloading(true);
    try {
      const link = document.createElement("a");
      link.href = generatedImage;
      link.download = `prompt-maharaja-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onNotify("Image downloaded");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-sm font-semibold text-[#0064E0]">
          AI Image Studio
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1C2B33] text-balance">
          AI Image Generator
        </h1>
        <p className="mt-2 text-base text-[#526370] max-w-2xl">
          Enter any prompt or pick one from the Prompt Maharaja library, choose a visual style, and generate free AI images instantly.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls Panel */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(28,43,51,0.06)] space-y-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="generator-prompt-input"
                className="text-sm font-semibold text-[#1C2B33]"
              >
                Your Prompt
              </label>
              <button
                type="button"
                onClick={handleEnhance}
                disabled={isEnhancing || !prompt.trim()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0064E0] hover:text-[#7A5CFF] disabled:opacity-50 cursor-pointer transition-colors"
              >
                {isEnhancing ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>{isEnhancing ? "Enhancing..." : "Enhance Prompt"}</span>
              </button>
            </div>

            <textarea
              id="generator-prompt-input"
              rows={5}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your scene, subject, lighting, lens, and colors..."
              className="w-full rounded-xl bg-[#F0F2F5] border border-transparent focus:border-[#0082FB] focus:bg-white p-3.5 text-sm text-[#1C2B33] placeholder-[#526370] leading-relaxed focus:outline-none transition-colors resize-y"
            />

            <div className="mt-2 flex flex-wrap gap-1.5">
              {PROMPTS.slice(0, 3).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPrompt(preset.prompt)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-[#F0F2F5] hover:bg-[#E4E8EE] text-[#526370] hover:text-[#1C2B33] transition-colors cursor-pointer truncate max-w-[170px]"
                >
                  {preset.title}
                </button>
              ))}
            </div>
          </div>

          {/* Style Selector */}
          <div>
            <span className="block text-sm font-semibold text-[#1C2B33] mb-2.5">
              Style Selector
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {GENERATOR_STYLES.map((style) => {
                const active = selectedStyle === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setSelectedStyle(style.id)}
                    className={`p-3 rounded-xl text-left border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB] ${
                      active
                        ? "border-[#0082FB] bg-[#0082FB]/8 shadow-sm"
                        : "border-[#E4E8EE] bg-white hover:bg-[#F0F2F5]"
                    }`}
                  >
                    <span
                      className={`block text-sm font-semibold ${
                        active ? "text-[#0064E0]" : "text-[#1C2B33]"
                      }`}
                    >
                      {style.label}
                    </span>
                    <span className="block mt-0.5 text-xs text-[#526370] line-clamp-1">
                      {style.summary}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <span className="block text-sm font-semibold text-[#1C2B33] mb-2.5">
              Aspect Ratio
            </span>
            <div className="grid grid-cols-4 gap-2">
              {Object.keys(ASPECT_RATIOS).map((ratioId) => {
                const active = aspectRatio === ratioId;
                return (
                  <button
                    key={ratioId}
                    type="button"
                    onClick={() => setAspectRatio(ratioId)}
                    className={`h-10 px-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[#0082FB] text-white"
                        : "bg-[#F0F2F5] text-[#526370] hover:text-[#1C2B33]"
                    }`}
                  >
                    {ratioId}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FF5280]/10 border border-[#FF5280]/30 text-sm text-[#1C2B33]"
            >
              <AlertCircle className="w-4 h-4 text-[#FF5280] shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isGenerating || !prompt.trim()}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(0,130,251,0.25)] hover:opacity-95 disabled:opacity-60 cursor-pointer transition-all duration-150"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Image...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Generate Image</span>
              </>
            )}
          </button>
        </form>

        {/* Right Preview Canvas */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(28,43,51,0.06)]">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="font-display text-lg font-bold text-[#1C2B33]">
              Preview Canvas
            </h2>
            {generatedImage && imageLoaded && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="h-9 px-3.5 rounded-xl bg-[#F0F2F5] hover:bg-[#E4E8EE] text-[#1C2B33] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {copiedLocal ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0082FB]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="h-9 px-3.5 rounded-xl bg-[#0082FB] hover:bg-[#0064E0] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60"
                >
                  {isDownloading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>Download</span>
                </button>
              </div>
            )}
          </div>

          <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#F0F2F5] overflow-hidden flex items-center justify-center border border-[#E4E8EE]">
            {isGenerating && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-6 bg-[#F0F2F5]">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0082FB] to-[#A033FF] flex items-center justify-center text-white mb-4 shadow-md">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
                <p className="font-display text-base font-bold text-[#1C2B33]">
                  Rendering your artwork...
                </p>
                <p className="mt-1 text-sm text-[#526370]">
                  Generating {GENERATOR_STYLES.find((s) => s.id === selectedStyle)?.label} via Pollinations
                </p>
              </div>
            )}

            {generatedImage && imageLoaded ? (
              <img
                key={generatedImage}
                src={generatedImage}
                alt={usedPrompt || "Generated AI image"}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain bg-[#F0F2F5]"
              />
            ) : (
              !isGenerating && (
                <div className="flex flex-col items-center text-center p-8 max-w-sm">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#0082FB] mb-4">
                    <ImageIcon className="w-7 h-7" />
                  </div>
                  <p className="font-display text-base font-bold text-[#1C2B33]">
                    {errorMsg || "Your generated image appears here"}
                  </p>
                  <p className="mt-1.5 text-sm text-[#526370]">
                    {errorMsg
                      ? "A fresh request will run automatically in 45 seconds."
                      : "Edit the prompt on the left, pick a style, and click Generate Image."}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
