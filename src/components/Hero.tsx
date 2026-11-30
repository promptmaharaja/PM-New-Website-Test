import { ArrowRight, Search } from "lucide-react";
import { TRENDING_TAGS } from "../data/prompts";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
  onSelectTag: (tag: string) => void;
  onOpenGenerator: () => void;
}

export function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectTag,
  onOpenGenerator,
}: HeroProps) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0064E0 0%, #0082FB 38%, #7A5CFF 75%, #A033FF 100%)",
      }}
    >
      {/* Subtle light geometric sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-white/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#FF5280]/20 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 text-center">
        <p className="text-sm font-medium text-white/90 tracking-wide mb-3">
          India&apos;s Curated AI Prompt Library
        </p>

        <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl mx-auto text-balance">
          Find Best AI Prompts
        </h1>

        <p className="mt-4 text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          Copy tested prompts for photorealistic portraits, cinema frames, Indian
          festivals, and studio brand visuals—or generate custom artwork directly.
        </p>

        {/* Search Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="mt-8 max-w-2xl mx-auto bg-white rounded-2xl p-2 shadow-[0_14px_40px_rgba(0,100,224,0.28)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
        >
          <div className="flex items-center flex-1 px-3 py-1.5">
            <Search className="w-5 h-5 text-[#526370] shrink-0 mr-3" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Holi portraits, 85mm fashion, Himalayan lake..."
              aria-label="Search best AI prompts"
              className="w-full text-base text-[#1C2B33] placeholder-[#526370] bg-transparent focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB]"
          >
            Search Prompts
          </button>
        </form>

        {/* Trending Filter Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
          <span className="text-xs font-medium text-white/85 mr-1">
            Trending:
          </span>
          {TRENDING_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSelectTag(tag)}
              className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={onOpenGenerator}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0064E0] text-sm font-semibold shadow-sm hover:bg-[#F0F2F5] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span>Open AI Image Generator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
