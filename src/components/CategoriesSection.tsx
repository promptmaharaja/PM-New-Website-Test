import { CATEGORIES, PROMPTS } from "../data/prompts";
import { CategoryName } from "../types";
import { PromptVisual } from "./PromptVisual";

interface CategoriesSectionProps {
  activeCategory: CategoryName | "All";
  onSelectCategory: (category: CategoryName) => void;
  onViewAll?: () => void;
  title?: string;
  showViewAllLink?: boolean;
}

export function CategoriesSection({
  activeCategory,
  onSelectCategory,
  onViewAll,
  title = "Browse Categories",
  showViewAllLink = true,
}: CategoriesSectionProps) {
  return (
    <section id="categories-section" className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-6">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C2B33]">
            {title}
          </h2>
          <p className="mt-1 text-sm text-[#526370]">
            Select a theme to filter curated prompts instantly
          </p>
        </div>
        {showViewAllLink && onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="text-sm font-semibold text-[#0064E0] hover:text-[#0082FB] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            All Categories
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((category) => {
          const count = PROMPTS.filter((p) => p.category === category.name).length;
          const isSelected = activeCategory === category.name;

          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onSelectCategory(category.name)}
              className={`group text-left bg-white rounded-2xl overflow-hidden transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB] ${
                isSelected
                  ? "ring-2 ring-[#0082FB] shadow-[0_8px_24px_rgba(0,130,251,0.16)]"
                  : "shadow-[0_2px_12px_rgba(28,43,51,0.06)] hover:shadow-[0_8px_24px_rgba(28,43,51,0.1)] hover:-translate-y-0.5"
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <PromptVisual
                  imageUrl={category.imageUrl}
                  artVariant={category.artVariant}
                  alt={`${category.name} AI prompts category`}
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#1C2B33] truncate">
                    {category.name}
                  </h3>
                  <span className="text-xs font-medium text-[#526370] tabular-nums shrink-0">
                    {count}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#526370] line-clamp-1">
                  {category.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
