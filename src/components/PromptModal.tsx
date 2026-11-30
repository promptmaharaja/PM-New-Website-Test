import { Check, Copy, Heart, Wand2, X } from "lucide-react";
import { PromptItem } from "../types";
import { PromptVisual } from "./PromptVisual";

interface PromptModalProps {
  item: PromptItem | null;
  isFavorite: boolean;
  isCopied: boolean;
  onClose: () => void;
  onCopy: (item: PromptItem) => void;
  onToggleFavorite: (id: string) => void;
  onTryInGenerator: (item: PromptItem) => void;
}

export function PromptModal({
  item,
  isFavorite,
  isCopied,
  onClose,
  onCopy,
  onToggleFavorite,
  onTryInGenerator,
}: PromptModalProps) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C2B33]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-[0_24px_64px_rgba(28,43,51,0.22)] grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#F0F2F5]">
          <PromptVisual
            imageUrl={item.imageUrl}
            artVariant={item.artVariant}
            alt={item.title}
          />
        </div>

        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="text-xs font-medium text-[#0064E0]">
                <span>{item.category}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#526370]">
                  ·
                </span>
                <span className="text-[#526370]">{item.aspectRatio}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#526370]">
                  ·
                </span>
                <span className="text-[#526370]">{item.modelTag}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close prompt details"
                className="w-9 h-9 rounded-full bg-[#F0F2F5] hover:bg-[#E4E8EE] flex items-center justify-center text-[#1C2B33] cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2
              id="prompt-modal-title"
              className="mt-2 font-display text-xl font-bold text-[#1C2B33]"
            >
              {item.title}
            </h2>

            <div className="mt-4 p-4 rounded-xl bg-[#F0F2F5] text-sm text-[#1C2B33] leading-relaxed">
              {item.prompt}
            </div>

            <p className="mt-3 text-xs text-[#526370]">
              Keywords: {item.tags.join(" · ")}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onCopy(item)}
              className="flex-1 min-w-[140px] h-11 px-4 rounded-xl bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              {isCopied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onTryInGenerator(item);
                onClose();
              }}
              className="h-11 px-4 rounded-xl bg-[#F0F2F5] hover:bg-[#E4E8EE] text-[#1C2B33] text-sm font-semibold flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Wand2 className="w-4 h-4 text-[#7A5CFF]" />
              <span>Generate Similar</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(item.id)}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              className="w-11 h-11 rounded-xl bg-[#F0F2F5] hover:bg-[#FFE9F0] flex items-center justify-center cursor-pointer transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? "fill-[#FF5280] text-[#FF5280]" : "text-[#526370]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
