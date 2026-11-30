import { X } from "lucide-react";
import { LegalDocId } from "../types";

interface InfoModalProps {
  docId: LegalDocId | null;
  onClose: () => void;
}

const DOC_CONTENT: Record<
  LegalDocId,
  { title: string; subtitle: string; paragraphs: string[] }
> = {
  about: {
    title: "About Prompt Maharaja",
    subtitle: "Curated AI prompts crafted for Indian & global creators",
    paragraphs: [
      "Prompt Maharaja is built to help designers, photographers, marketers, and AI artists discover reliable, high-detail prompts without guesswork.",
      "Every prompt in our library is organized across popular visual themes—AI Girls, Cinematic, Couple, Baby, Festival, Nature, and Business—so you can copy proven lighting, lens, and styling cues in a single click.",
      "Need help or want to suggest a prompt collection? Reach us anytime at hello@promptmaharaja.in.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "Your favorites and browsing stay private",
    paragraphs: [
      "Prompt Maharaja stores your favorite prompts directly in your browser's local storage. We do not sell, rent, or track your personal prompt collections.",
      "When you use the AI Image Generator Tool, your prompt text is sent solely to generate the requested artwork and is not published publicly.",
      "For any privacy questions or data inquiries, write to hello@promptmaharaja.in.",
    ],
  },
  terms: {
    title: "Terms of Use",
    subtitle: "Simple guidelines for using Prompt Maharaja",
    paragraphs: [
      "All curated prompts displayed on Prompt Maharaja are free to copy, customize, and use in your creative workflows and personal or commercial projects.",
      "Please use the AI Image Generator responsibly and avoid generating harmful, misleading, or infringing content.",
      "Questions regarding licensing or partnerships can be directed to hello@promptmaharaja.in.",
    ],
  },
};

export function InfoModal({ docId, onClose }: InfoModalProps) {
  if (!docId) return null;
  const content = DOC_CONTENT[docId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C2B33]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-[0_24px_64px_rgba(28,43,51,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="info-modal-title"
              className="font-display text-xl font-bold text-[#1C2B33]"
            >
              {content.title}
            </h2>
            <p className="mt-1 text-sm text-[#0064E0] font-medium">
              {content.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-[#F0F2F5] hover:bg-[#E4E8EE] flex items-center justify-center text-[#1C2B33] cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm text-[#526370] leading-relaxed">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 rounded-xl bg-gradient-to-r from-[#0082FB] to-[#A033FF] text-white text-sm font-semibold cursor-pointer hover:opacity-95 transition-opacity"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
