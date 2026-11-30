import { Mail } from "lucide-react";
import { LegalDocId, PageView } from "../types";

interface FooterProps {
  onNavigate: (view: PageView) => void;
  onOpenLegal: (doc: LegalDocId) => void;
  onCopyEmail: () => void;
}

export function Footer({ onNavigate, onOpenLegal, onCopyEmail }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#E4E8EE] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <button
              type="button"
              onClick={() => {
                onNavigate("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0082FB] via-[#7A5CFF] to-[#A033FF] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 text-white"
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
              <span className="font-display text-base font-bold text-[#1C2B33]">
                Prompt Maharaja
              </span>
            </button>
            <p className="mt-2 text-sm text-[#526370] max-w-md">
              India&apos;s curated AI prompt library for creators, designers, and storytellers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#526370]">
            <button
              type="button"
              onClick={() => onOpenLegal("about")}
              className="hover:text-[#0064E0] transition-colors cursor-pointer whitespace-nowrap"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("privacy")}
              className="hover:text-[#0064E0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("terms")}
              className="hover:text-[#0064E0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Terms
            </button>
            <a
              href="mailto:hello@promptmaharaja.in"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 text-[#0064E0] hover:text-[#7A5CFF] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>hello@promptmaharaja.in</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#F0F2F5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#526370]">
          <span>© 2026 Prompt Maharaja. Made for creators in India.</span>
          <span>Contact: hello@promptmaharaja.in</span>
        </div>
      </div>
    </footer>
  );
}
