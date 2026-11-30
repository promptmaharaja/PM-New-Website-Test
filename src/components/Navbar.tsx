import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { PageView } from "../types";

interface NavbarProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  favoritesCount: number;
}

export function Navbar({
  currentView,
  onNavigate,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  favoritesCount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageView; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "categories", label: "Categories" },
    {
      id: "favorites",
      label: favoritesCount > 0 ? `Favorites (${favoritesCount})` : "Favorites",
    },
    { id: "generate", label: "Generate" },
  ];

  const handleNavClick = (view: PageView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E8EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB] rounded-lg py-1"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0082FB] via-[#7A5CFF] to-[#A033FF] flex items-center justify-center shadow-sm shrink-0">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 17l2-9 5 4 2-6 2 6 5-4 2 9H3z" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#1C2B33] whitespace-nowrap">
            Prompt Maharaja
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0082FB] rounded-md tabular-nums ${
                  active
                    ? "text-[#0064E0] font-semibold"
                    : "text-[#526370] hover:text-[#1C2B33]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#0082FB] to-[#A033FF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Search Bar + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit();
            }}
            className="hidden sm:flex items-center bg-[#F0F2F5] rounded-full px-3.5 py-1.5 w-52 lg:w-64 border border-transparent focus-within:border-[#0082FB] focus-within:bg-white transition-all duration-150"
          >
            <Search className="w-4 h-4 text-[#526370] shrink-0 mr-2" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search prompts..."
              aria-label="Search prompts"
              className="w-full bg-transparent text-sm text-[#1C2B33] placeholder-[#526370] focus:outline-none"
            />
          </form>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-[#1C2B33] hover:bg-[#F0F2F5] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E8EE] bg-white px-4 py-3 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit();
              setMobileMenuOpen(false);
            }}
            className="flex items-center bg-[#F0F2F5] rounded-xl px-3.5 py-2.5 border border-transparent focus-within:border-[#0082FB] focus-within:bg-white"
          >
            <Search className="w-4 h-4 text-[#526370] shrink-0 mr-2" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search AI prompts..."
              aria-label="Search AI prompts"
              className="w-full bg-transparent text-sm text-[#1C2B33] placeholder-[#526370] focus:outline-none"
            />
          </form>

          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`h-11 px-4 rounded-xl text-sm font-medium text-left transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? "bg-[#0082FB]/10 text-[#0064E0] font-semibold"
                      : "bg-[#F0F2F5] text-[#1C2B33] hover:bg-[#E4E8EE]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
