import { Heart, Trash2 } from "lucide-react";
import { PromptItem } from "../types";
import { PromptCard } from "./PromptCard";

interface FavoritesViewProps {
  favoritePrompts: PromptItem[];
  copiedId: string | null;
  onCopy: (item: PromptItem) => void;
  onToggleFavorite: (id: string) => void;
  onClearAll: () => void;
  onBrowsePrompts: () => void;
  onOpenDetail: (item: PromptItem) => void;
  onTryInGenerator: (item: PromptItem) => void;
}

export function FavoritesView({
  favoritePrompts,
  copiedId,
  onCopy,
  onToggleFavorite,
  onClearAll,
  onBrowsePrompts,
  onOpenDetail,
  onTryInGenerator,
}: FavoritesViewProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 min-h-[60vh]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-semibold text-[#FF5280]">Saved Library</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1C2B33]">
            Your Favorite Prompts
          </h1>
          <p className="mt-2 text-base text-[#526370] tabular-nums">
            {favoritePrompts.length}{" "}
            {favoritePrompts.length === 1 ? "prompt saved" : "prompts saved"} on
            this device
          </p>
        </div>

        {favoritePrompts.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="h-10 px-4 rounded-xl bg-white border border-[#E4E8EE] hover:bg-[#FFE9F0] hover:border-[#FF5280]/40 text-sm font-medium text-[#1C2B33] inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
          >
            <Trash2 className="w-4 h-4 text-[#FF5280]" aria-hidden="true" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {favoritePrompts.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 sm:p-14 text-center shadow-[0_2px_12px_rgba(28,43,51,0.06)] max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#FF5280]/10 text-[#FF5280] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-7 h-7" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#1C2B33]">
            No saved prompts yet
          </h2>
          <p className="mt-2 text-sm text-[#526370] leading-relaxed">
            Tap the heart icon on any prompt card to keep your favorite portraits,
            cinematic styles, and festival prompts handy here.
          </p>
          <button
            type="button"
            onClick={onBrowsePrompts}
            className="mt-6 h-11 px-6 rounded-xl bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white text-sm font-semibold cursor-pointer hover:opacity-95 transition-opacity"
          >
            Explore Prompt Library
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoritePrompts.map((item) => (
            <PromptCard
              key={item.id}
              item={item}
              isFavorite={true}
              isCopied={copiedId === item.id}
              onCopy={onCopy}
              onToggleFavorite={onToggleFavorite}
              onOpenDetail={onOpenDetail}
              onTryInGenerator={onTryInGenerator}
            />
          ))}
        </div>
      )}
    </section>
  );
}
