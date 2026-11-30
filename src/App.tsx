import { useEffect, useMemo, useState } from "react";
import { Check, SearchX } from "lucide-react";
import { CATEGORIES, PROMPTS } from "./data/prompts";
import { CategoryName, LegalDocId, PageView, PromptItem } from "./types";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CategoriesSection } from "./components/CategoriesSection";
import { PromptCard } from "./components/PromptCard";
import { PromptModal } from "./components/PromptModal";
import { GeneratorView } from "./components/GeneratorView";
import { FavoritesView } from "./components/FavoritesView";
import { Footer } from "./components/Footer";
import { InfoModal } from "./components/InfoModal";

const FAVORITES_STORAGE_KEY = "prompt_maharaja_favorites_v1";

function loadInitialFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryName | "All">("All");
  const [favoriteIds, setFavoriteIds] = useState<string[]>(loadInitialFavorites);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptItem | null>(null);
  const [generatorPrompt, setGeneratorPrompt] = useState<string>("");
  const [legalDoc, setLegalDoc] = useState<LegalDocId | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(18);

  useEffect(() => {
    setVisibleCount(18);
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [favoriteIds]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyPrompt = async (item: PromptItem) => {
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopiedId(item.id);
      showToast("Copied");
      setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1800);
    } catch {
      showToast("Copy failed — please select and copy manually");
    }
  };

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      showToast(exists ? "Removed from Favorites" : "Saved to Favorites");
      return next;
    });
  };

  const handleTryInGenerator = (item: PromptItem) => {
    setGeneratorPrompt(item.prompt);
    setCurrentView("generate");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToLibrary = () => {
    const el = document.getElementById("prompts-library");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (currentView !== "home" && currentView !== "categories" && value.trim()) {
      setCurrentView("home");
    }
  };

  const handleSearchSubmit = () => {
    if (currentView !== "home" && currentView !== "categories") {
      setCurrentView("home");
    }
    setTimeout(scrollToLibrary, 50);
  };

  const handleSelectTag = (tag: string) => {
    setActiveCategory("All");
    setSearchQuery(tag);
    if (currentView !== "home") {
      setCurrentView("home");
    }
    setTimeout(scrollToLibrary, 50);
  };

  const handleSelectCategory = (category: CategoryName) => {
    setActiveCategory((prev) => (prev === category ? "All" : category));
    setTimeout(scrollToLibrary, 50);
  };

  const filteredPrompts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROMPTS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = `${item.title} ${item.category} ${item.prompt} ${item.tags.join(" ")} ${item.modelTag}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [searchQuery, activeCategory]);

  const displayedPrompts = useMemo(
    () => filteredPrompts.slice(0, visibleCount),
    [filteredPrompts, visibleCount]
  );

  const favoritePrompts = useMemo(
    () => PROMPTS.filter((item) => favoriteIds.includes(item.id)),
    [favoriteIds]
  );

  const renderPromptLibrarySection = () => (
    <section
      id="prompts-library"
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-8 scroll-mt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C2B33]">
            {activeCategory === "All" ? "Featured AI Prompts" : `${activeCategory} Prompts`}
          </h2>
          <p className="mt-1 text-sm text-[#526370] tabular-nums">
            Showing {displayedPrompts.length} of {filteredPrompts.length}{" "}
            {filteredPrompts.length === 1 ? "prompt" : "prompts"}
            {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ""}
          </p>
        </div>

        {(activeCategory !== "All" || searchQuery.trim() !== "") && (
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="text-sm font-semibold text-[#0064E0] hover:text-[#7A5CFF] cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Interactive Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
        <button
          type="button"
          onClick={() => setActiveCategory("All")}
          className={`h-10 px-4 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 tabular-nums ${
            activeCategory === "All"
              ? "bg-[#0082FB] text-white shadow-sm"
              : "bg-white text-[#526370] hover:text-[#1C2B33] shadow-[0_1px_4px_rgba(28,43,51,0.05)]"
          }`}
        >
          All ({PROMPTS.length})
        </button>
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.name;
          const catCount = PROMPTS.filter((p) => p.category === cat.name).length;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => setActiveCategory(cat.name)}
              className={`h-10 px-4 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 tabular-nums ${
                active
                  ? "bg-[#0082FB] text-white shadow-sm"
                  : "bg-white text-[#526370] hover:text-[#1C2B33] shadow-[0_1px_4px_rgba(28,43,51,0.05)]"
              }`}
            >
              {cat.name} ({catCount})
            </button>
          );
        })}
      </div>

      {/* Prompt Cards Grid */}
      {filteredPrompts.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center shadow-[0_2px_12px_rgba(28,43,51,0.06)]">
          <div className="w-12 h-12 rounded-2xl bg-[#F0F2F5] text-[#0082FB] flex items-center justify-center mx-auto mb-3">
            <SearchX className="w-6 h-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-[#1C2B33]">
            No prompts matched your search
          </h3>
          <p className="mt-1 text-sm text-[#526370]">
            Try another keyword or clear your active category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 h-10 px-5 rounded-xl bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white text-sm font-semibold cursor-pointer"
          >
            Show All Prompts
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedPrompts.map((item) => (
              <PromptCard
                key={item.id}
                item={item}
                isFavorite={favoriteIds.includes(item.id)}
                isCopied={copiedId === item.id}
                onCopy={handleCopyPrompt}
                onToggleFavorite={handleToggleFavorite}
                onOpenDetail={setSelectedPrompt}
                onTryInGenerator={handleTryInGenerator}
              />
            ))}
          </div>

          {visibleCount < filteredPrompts.length && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 18)}
                className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white text-sm font-semibold shadow-sm hover:opacity-95 cursor-pointer transition-opacity tabular-nums"
              >
                Load More Prompts ({filteredPrompts.length - visibleCount} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredPrompts.length)}
                className="h-11 px-5 rounded-xl bg-white hover:bg-[#E4E8EE] text-[#1C2B33] text-sm font-semibold shadow-[0_1px_4px_rgba(28,43,51,0.06)] cursor-pointer transition-colors"
              >
                View All
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F2F5] text-[#1C2B33]">
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        favoritesCount={favoriteIds.length}
      />

      <main className="flex-1">
        {currentView === "home" && (
          <>
            <Hero
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              onSearchSubmit={handleSearchSubmit}
              onSelectTag={handleSelectTag}
              onOpenGenerator={() => {
                setCurrentView("generate");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <CategoriesSection
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              onViewAll={() => {
                setCurrentView("categories");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            {renderPromptLibrarySection()}
          </>
        )}

        {currentView === "categories" && (
          <>
            <CategoriesSection
              title="All Prompt Categories"
              showViewAllLink={false}
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
            />
            {renderPromptLibrarySection()}
          </>
        )}

        {currentView === "favorites" && (
          <FavoritesView
            favoritePrompts={favoritePrompts}
            copiedId={copiedId}
            onCopy={handleCopyPrompt}
            onToggleFavorite={handleToggleFavorite}
            onClearAll={() => {
              setFavoriteIds([]);
              showToast("Cleared all favorites");
            }}
            onBrowsePrompts={() => {
              setCurrentView("home");
              setTimeout(scrollToLibrary, 50);
            }}
            onOpenDetail={setSelectedPrompt}
            onTryInGenerator={handleTryInGenerator}
          />
        )}

        {currentView === "generate" && (
          <GeneratorView
            initialPrompt={generatorPrompt}
            onNotify={showToast}
          />
        )}
      </main>

      <Footer
        onNavigate={setCurrentView}
        onOpenLegal={setLegalDoc}
        onCopyEmail={() => {
          navigator.clipboard?.writeText("hello@promptmaharaja.in").catch(() => {});
          showToast("Email copied: hello@promptmaharaja.in");
        }}
      />

      {/* Modals */}
      <PromptModal
        item={selectedPrompt}
        isFavorite={selectedPrompt ? favoriteIds.includes(selectedPrompt.id) : false}
        isCopied={selectedPrompt ? copiedId === selectedPrompt.id : false}
        onClose={() => setSelectedPrompt(null)}
        onCopy={handleCopyPrompt}
        onToggleFavorite={handleToggleFavorite}
        onTryInGenerator={handleTryInGenerator}
      />

      <InfoModal docId={legalDoc} onClose={() => setLegalDoc(null)} />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-[#1C2B33] text-white text-sm font-semibold shadow-[0_12px_32px_rgba(28,43,51,0.28)] flex items-center gap-2 whitespace-nowrap"
        >
          <span className="w-5 h-5 rounded-full bg-[#0082FB] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
