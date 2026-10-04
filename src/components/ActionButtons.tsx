import { useState } from "react";
import type { GameState } from "@/game/types";
import { useI18n } from "@/i18n/I18nContext";
import { Search, HandCoins, Briefcase, Bed, Recycle } from "lucide-react";

interface ActionButtonsProps {
  state: GameState;
  onColetar: () => void;
  onPedir: () => void;
  onProcurarComida: () => void;
  onDormir: () => void;
  onBico: () => void;
}

interface BtnConfig {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  emoji: string;
  color: string;
}

export function ActionButtons({
  state,
  onColetar,
  onPedir,
  onProcurarComida,
  onDormir,
  onBico,
}: ActionButtonsProps) {
  const { t } = useI18n();
  const disabled = !state.vivo;
  const [clicked, setClicked] = useState<string | null>(null);

  const handleClick = (key: string, fn: () => void) => {
    if (disabled) return;
    setClicked(key);
    setTimeout(() => setClicked(null), 400);
    fn();
  };

  const btns: BtnConfig[] = [
    { onClick: onColetar, icon: <Recycle size={20} />, label: t.actionCollect, emoji: "♻️", color: "#22c55e" },
    { onClick: onPedir, icon: <HandCoins size={20} />, label: t.actionBeg, emoji: "🤲", color: "#f59e0b" },
    { onClick: onProcurarComida, icon: <Search size={20} />, label: t.actionFood, emoji: "🔍", color: "#f97316" },
    { onClick: onBico, icon: <Briefcase size={20} />, label: t.actionOddJob, emoji: "🔧", color: "#3b82f6" },
    { onClick: onDormir, icon: <Bed size={20} />, label: t.actionSleep, emoji: "😴", color: "#6366f1" },
  ];

  return (
    <div className="popup-icon-grid popup-icon-grid-5">
      {btns.map((b, i) => {
        const key = `btn-${i}`;
        const isClicked = clicked === key;
        return (
          <button
            key={key}
            onClick={() => handleClick(key, b.onClick)}
            disabled={disabled}
            className={`popup-icon ${isClicked ? "animate-pop" : ""}`}
            style={{ borderColor: `${b.color}55` }}
          >
            <span className="popup-emoji">{b.emoji}</span>
            <span>{b.label}</span>
          </button>
        );
      })}
    </div>
  );
}
