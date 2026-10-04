import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Globe } from "lucide-react";

const STORAGE_KEY = "street-survivor-save";

function temSave(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return !!(parsed?.stats && parsed?.dia);
  } catch {
    return false;
  }
}

interface MainMenuProps {
  onNovoJogo: () => void;
  onContinuar: () => void;
}

export function MainMenu({ onNovoJogo, onContinuar }: MainMenuProps) {
  const { t, lang, toggleLang } = useI18n();
  const [visible, setVisible] = useState(false);
  const [hasSave, setHasSave] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);

  useEffect(() => {
    setHasSave(temSave());
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center"
      style={{
        backgroundColor: "#0d1117",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.6s ease-out",
      }}
    >
      {/* Scanlines overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
        }}
      />

      {/* Glow vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      <div className="relative z-20 flex flex-col items-center gap-10 px-6">
        {/* Game title */}
        <div className="text-center">
          <h1
            className="text-5xl sm:text-6xl font-black tracking-tight leading-none"
            style={{
              color: "#e8d5a3",
              textShadow: "0 0 40px rgba(232,213,163,0.3), 0 2px 0 rgba(0,0,0,0.8)",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            {t.menuTitle1}
          </h1>
          <h2
            className="text-3xl sm:text-4xl font-black tracking-widest uppercase mt-1"
            style={{
              color: "#6ee847",
              textShadow: "0 0 30px rgba(110,232,71,0.4), 0 2px 0 rgba(0,0,0,0.8)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {t.menuTitle2}
          </h2>
          <p className="text-stone-500 text-xs tracking-widest uppercase mt-3">
            {t.menuSubtitle}
          </p>
        </div>

        {/* Hero image */}
        <div className="w-full max-w-xl relative">
          <img
            src="/assets/images/Gemini_Generated_Image_ld4tfild4tfild4t.jpg"
            alt="Homeless Simulator"
            className="w-full h-auto rounded-xl object-cover"
            style={{
              imageRendering: "pixelated",
              boxShadow: "0 0 40px rgba(110,232,71,0.12), 0 0 80px rgba(0,0,0,0.8)",
              border: "2px solid rgba(110,232,71,0.15)",
            }}
            draggable={false}
          />
          <div
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(13,17,23,0.6) 0%, transparent 40%)",
            }}
          />
        </div>

        {/* Menu buttons */}
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <MenuButton
            label={t.menuNewGame}
            accent="#6ee847"
            hovered={hoveredBtn === "novo"}
            onHover={() => setHoveredBtn("novo")}
            onLeave={() => setHoveredBtn(null)}
            onClick={onNovoJogo}
          />
          <MenuButton
            label={t.menuContinue}
            accent="#e8d5a3"
            disabled={!hasSave}
            hovered={hoveredBtn === "cont"}
            onHover={() => setHoveredBtn("cont")}
            onLeave={() => setHoveredBtn(null)}
            onClick={onContinuar}
          />
        </div>

        {/* Language toggle */}
        <button
          onClick={toggleLang}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-700 bg-stone-900/60 hover:border-amber-500/50 hover:bg-stone-800/60 transition-all text-xs font-medium text-stone-400 hover:text-amber-300"
        >
          <Globe size={14} />
          <span>{lang === "pt" ? "Português" : "English"}</span>
          <span className="text-stone-600">·</span>
          <span className="text-stone-500">{lang === "pt" ? "English" : "Português"}</span>
        </button>

        <p className="text-stone-700 text-[10px] tracking-widest uppercase mt-2">
          {t.menuCopyright}
        </p>
      </div>
    </div>
  );
}

interface MenuButtonProps {
  label: string;
  accent: string;
  disabled?: boolean;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
}

function MenuButton({ label, accent, disabled, hovered, onHover, onLeave, onClick }: MenuButtonProps) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      disabled={disabled}
      className="relative w-full py-4 text-base font-bold tracking-widest uppercase overflow-hidden transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
      style={{
        background: hovered && !disabled
          ? `linear-gradient(90deg, ${accent}22, ${accent}44, ${accent}22)`
          : "rgba(255,255,255,0.04)",
        border: `2px solid ${hovered && !disabled ? accent : "rgba(255,255,255,0.1)"}`,
        color: hovered && !disabled ? accent : "#7c7c7c",
        borderRadius: "8px",
        textShadow: hovered && !disabled ? `0 0 20px ${accent}88` : "none",
        boxShadow: hovered && !disabled ? `0 0 20px ${accent}22, inset 0 0 20px ${accent}11` : "none",
        transform: hovered && !disabled ? "scale(1.02)" : "scale(1)",
      }}
    >
      {/* Scanline accent */}
      {hovered && !disabled && (
        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-lg"
          style={{ color: accent }}
        >
          ▶
        </span>
      )}
      {label}
    </button>
  );
}
