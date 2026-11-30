import { Check, Copy, Heart, Wand2 } from "lucide-react";
import { PromptItem } from "../types";
import { PromptVisual } from "./PromptVisual";

interface PromptCardProps {
  item: PromptItem;
  isFavorite: boolean;
  isCopied: boolean;
  onCopy: (item: PromptItem) => void;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (item: PromptItem) => void;
  onTryInGenerator: (item: PromptItem) => void;
}

export function PromptCard({
  item,
  isFavorite,
  isCopied,
  onCopy,
  onToggleFavorite,
  onOpenDetail,
  onTryInGenerator,
}: PromptCardProps) {
  return (
    <article className="group bg-white rounded-2xl shadow-[0_2px_12px_rgba(28,43,51,0.06)] hover:shadow-[0_10px_28px_rgba(28,43,51,0.1)] transition-all duration-200 overflow-hidden flex flex-col">
      {/* Visual Preview */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenDetail(item)}
          aria-label={`View full prompt for ${item.title}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB]"
        >
          <PromptVisual
            imageUrl={item.imageUrl}
            artVariant={item.artVariant}
            alt={item.title}
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(item.id)}
          aria-label={isFavorite ? `Remove ${item.title} from favorites` : `Save ${item.title} to favorites`}
          aria-pressed={isFavorite}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm shadow-sm flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5280]"
        >
          <Heart
            className={`w-5 h-5 transition-colors duration-150 ${
              isFavorite
                ? "fill-[#FF5280] text-[#FF5280]"
                : "text-[#526370] hover:text-[#FF5280]"
            }`}
          />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Unboxed Clean Metadata */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#0064E0]">
          <span>{item.category}</span>
          <span aria-hidden="true" className="text-[#526370]">
            ·
          </span>
          <span className="text-[#526370]">{item.aspectRatio}</span>
          <span aria-hidden="true" className="text-[#526370]">
            ·
          </span>
          <span className="text-[#526370] truncate">{item.modelTag}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold text-[#1C2B33] leading-snug">
          <button
            type="button"
            onClick={() => onOpenDetail(item)}
            className="text-left hover:text-[#0064E0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            {item.title}
          </button>
        </h3>

        <p className="mt-2 text-sm text-[#526370] leading-relaxed line-clamp-3 flex-1">
          {item.prompt}
        </p>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-[#F0F2F5] flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onCopy(item)}
            className={`flex-1 h-10 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB] ${
              isCopied
                ? "bg-[#0064E0] text-white"
                : "bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white hover:opacity-95 active:scale-[0.99]"
            }`}
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Copy Prompt</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onTryInGenerator(item)}
            title="Use in AI Image Generator"
            aria-label={`Try ${item.title} in AI Image Generator`}
            className="h-10 px-3.5 rounded-xl bg-[#F0F2F5] hover:bg-[#E4E8EE] text-[#1C2B33] text-sm font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB]"
          >
            <Wand2 className="w-4 h-4 text-[#7A5CFF]" aria-hidden="true" />
            <span>Use</span>
          </button>
        </div>
      </div>
    </article>
  );
}
