import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { ArtVariant } from "../types";

interface PromptVisualProps {
  imageUrl?: string;
  artVariant?: ArtVariant;
  alt: string;
  className?: string;
}

function CustomArtScene({ variant }: { variant?: ArtVariant }) {
  switch (variant) {
    case "business-exec":
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-exec" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EEF5FF" />
              <stop offset="100%" stopColor="#E9E4FF" />
            </linearGradient>
            <linearGradient id="card-exec" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0082FB" />
              <stop offset="100%" stopColor="#7A5CFF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-exec)" />
          <circle cx="330" cy="60" r="85" fill="#0082FB" fillOpacity="0.1" />
          <circle cx="70" cy="240" r="95" fill="#A033FF" fillOpacity="0.09" />
          {/* Architectural glass grid */}
          <rect x="44" y="42" width="312" height="216" rx="18" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="64" y="64" width="128" height="172" rx="14" fill="url(#card-exec)" />
          {/* Stylized portrait silhouette in blue-violet */}
          <circle cx="128" cy="122" r="28" fill="#FFFFFF" fillOpacity="0.95" />
          <path
            d="M84 214 C84 176 172 176 172 214 Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
          {/* Clean UI lines */}
          <rect x="212" y="76" width="120" height="14" rx="7" fill="#1C2B33" fillOpacity="0.85" />
          <rect x="212" y="102" width="88" height="10" rx="5" fill="#0082FB" fillOpacity="0.45" />
          <rect x="212" y="132" width="120" height="44" rx="10" fill="#F0F2F5" />
          <rect x="224" y="144" width="66" height="8" rx="4" fill="#7A5CFF" fillOpacity="0.5" />
          <rect x="224" y="158" width="94" height="6" rx="3" fill="#1C2B33" fillOpacity="0.2" />
          <rect x="212" y="190" width="120" height="34" rx="10" fill="#0082FB" />
          <rect x="242" y="203" width="60" height="8" rx="4" fill="#FFFFFF" />
        </svg>
      );
    case "business-brand":
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-brand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F0F5FF" />
              <stop offset="100%" stopColor="#F4EDFF" />
            </linearGradient>
            <linearGradient id="laptop-screen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0064E0" />
              <stop offset="55%" stopColor="#0082FB" />
              <stop offset="100%" stopColor="#A033FF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-brand)" />
          <rect x="65" y="54" width="270" height="168" rx="16" fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="2" />
          <rect x="79" y="68" width="242" height="140" rx="10" fill="url(#laptop-screen)" />
          <circle cx="130" cy="122" r="24" fill="#FFFFFF" fillOpacity="0.2" />
          <rect x="170" y="106" width="120" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
          <rect x="170" y="128" width="84" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="170" y="150" width="68" height="24" rx="8" fill="#FF5280" />
          <path d="M44 226 H356 L342 246 H58 Z" fill="#D5DFEC" />
          <rect x="168" y="226" width="64" height="5" rx="2.5" fill="#9AA9BC" />
        </svg>
      );
    case "ai-girls-saree":
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-saree" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E6F1FF" />
              <stop offset="55%" stopColor="#EFEAFF" />
              <stop offset="100%" stopColor="#FFEAF1" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-saree)" />
          {/* Heritage arch */}
          <path d="M90 270 V135 C90 70 310 70 310 135 V270 Z" fill="#FFFFFF" fillOpacity="0.72" />
          <path d="M120 270 V145 C120 98 280 98 280 145 V270 Z" fill="#0082FB" fillOpacity="0.12" />
          {/* Flowing organza drape motif */}
          <path d="M135 270 C150 190 245 170 265 270 Z" fill="#0082FB" fillOpacity="0.75" />
          <path d="M155 270 C175 185 230 175 245 270 Z" fill="#7A5CFF" fillOpacity="0.65" />
          <circle cx="200" cy="135" r="24" fill="#1C2B33" fillOpacity="0.82" />
          <circle cx="285" cy="90" r="14" fill="#FF5280" fillOpacity="0.75" />
          <circle cx="115" cy="110" r="10" fill="#FF5280" fillOpacity="0.55" />
        </svg>
      );
    case "cinematic-monsoon":
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-monsoon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0064E0" />
              <stop offset="65%" stopColor="#0082FB" />
              <stop offset="100%" stopColor="#7A5CFF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-monsoon)" />
          <rect x="42" y="34" width="316" height="232" rx="22" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" />
          {/* Rolling monsoon hills */}
          <path d="M44 215 Q130 145 215 190 T356 175 V244 Q356 264 336 264 H64 Q44 264 44 244 Z" fill="#1C2B33" fillOpacity="0.28" />
          {/* Rain streaks */}
          <line x1="110" y1="60" x2="92" y2="120" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="190" y1="75" x2="172" y2="145" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          <line x1="275" y1="55" x2="255" y2="135" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="305" cy="86" r="16" fill="#FF5280" fillOpacity="0.7" />
        </svg>
      );
    case "couple-jaipur":
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-jaipur" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE9F0" />
              <stop offset="55%" stopColor="#EFE9FF" />
              <stop offset="100%" stopColor="#E2F0FF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-jaipur)" />
          <path d="M70 280 V120 C70 55 195 55 195 120 V280 Z" fill="#FFFFFF" fillOpacity="0.82" />
          <path d="M205 280 V120 C205 55 330 55 330 120 V280 Z" fill="#FFFFFF" fillOpacity="0.82" />
          <circle cx="170" cy="145" r="20" fill="#0082FB" fillOpacity="0.85" />
          <circle cx="230" cy="148" r="19" fill="#FF5280" fillOpacity="0.85" />
          <path d="M136 270 C136 200 204 200 204 270 Z" fill="#0082FB" fillOpacity="0.65" />
          <path d="M196 270 C196 202 264 202 264 270 Z" fill="#A033FF" fillOpacity="0.6" />
        </svg>
      );
    case "baby-cloud":
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-baby" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EAF4FF" />
              <stop offset="100%" stopColor="#F4EEFF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-baby)" />
          <circle cx="145" cy="175" r="55" fill="#FFFFFF" />
          <circle cx="205" cy="155" r="68" fill="#FFFFFF" />
          <circle cx="265" cy="178" r="52" fill="#FFFFFF" />
          <rect x="130" y="170" width="145" height="60" rx="30" fill="#FFFFFF" />
          <ellipse cx="200" cy="195" rx="68" ry="38" fill="#0082FB" fillOpacity="0.2" />
          <circle cx="200" cy="175" r="28" fill="#7A5CFF" fillOpacity="0.28" />
          <circle cx="110" cy="82" r="10" fill="#FF5280" fillOpacity="0.45" />
          <circle cx="300" cy="92" r="14" fill="#0082FB" fillOpacity="0.35" />
        </svg>
      );
    case "festival-diwali":
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-fest" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0064E0" />
              <stop offset="60%" stopColor="#7A5CFF" />
              <stop offset="100%" stopColor="#A033FF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-fest)" />
          {/* Hanging geometric glass lanterns */}
          <line x1="110" y1="0" x2="110" y2="95" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
          <rect x="86" y="95" width="48" height="72" rx="14" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="110" cy="131" r="14" fill="#FF5280" />
          <line x1="205" y1="0" x2="205" y2="65" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
          <rect x="175" y="65" width="60" height="86" rx="18" fill="#FFFFFF" fillOpacity="0.95" />
          <circle cx="205" cy="108" r="18" fill="#0082FB" />
          <line x1="295" y1="0" x2="295" y2="110" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
          <rect x="273" y="110" width="44" height="64" rx="12" fill="#FFFFFF" fillOpacity="0.88" />
          <circle cx="295" cy="142" r="12" fill="#A033FF" />
          {/* Rangoli arc */}
          <circle cx="200" cy="285" r="75" fill="#FFFFFF" fillOpacity="0.2" />
          <circle cx="200" cy="285" r="46" fill="#FF5280" fillOpacity="0.55" />
        </svg>
      );
    case "nature-kerala":
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-kerala" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCEBFF" />
              <stop offset="55%" stopColor="#ECE6FF" />
              <stop offset="100%" stopColor="#0082FB" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-kerala)" />
          <circle cx="280" cy="96" r="36" fill="#FFFFFF" fillOpacity="0.85" />
          <path d="M0 175 Q110 155 210 178 T400 170 V300 H0 Z" fill="#0082FB" fillOpacity="0.72" />
          <path d="M0 215 Q120 198 240 218 T400 210 V300 H0 Z" fill="#7A5CFF" fillOpacity="0.45" />
          {/* Stylized boat */}
          <path d="M130 222 Q200 242 270 222 L254 236 Q200 250 146 236 Z" fill="#1C2B33" fillOpacity="0.8" />
          <rect x="172" y="206" width="56" height="16" rx="8" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      );
  }
}

export function PromptVisual({ imageUrl, artVariant, alt, className = "" }: PromptVisualProps) {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#E8EEF5] ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (artVariant) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#EEF3FA] ${className}`}>
        <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <CustomArtScene variant={artVariant} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0082FB]/15 via-[#7A5CFF]/15 to-[#A033FF]/15 text-[#1C2B33] p-4 text-center ${className}`}
    >
      <ImageIcon className="w-8 h-8 text-[#0082FB] mb-2" />
      <span className="text-xs font-medium text-[#526370] line-clamp-2">{alt}</span>
    </div>
  );
}
