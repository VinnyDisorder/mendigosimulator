import type { Stats, StatKey, NeedKey } from "@/game/types";
import { MAX_STAT } from "@/game/constants";
import { useI18n } from "@/i18n/I18nContext";
import type { Translation } from "@/i18n/translations";
import { Heart, Utensils, Thermometer, Moon, Wine, Brain, DollarSign, Pill } from "lucide-react";

interface StatBarProps {
  label: string;
  valor: number;
  icon: React.ReactNode;
  cor: string;
  corBg: string;
  invert?: boolean;
}

function StatBar({ label, valor, icon, cor, corBg, invert }: StatBarProps) {
  const pct = Math.max(0, Math.min(100, (valor / MAX_STAT) * 100));
  const display = invert ? 100 - pct : pct;
  const corReal = invert && pct > 70 ? "#ef4444" : cor;
  return (
    <div className="status-row">
      <div className="status-label">
        <span style={{ color: corReal }}>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="status-track">
        <div
          className="status-fill"
          style={{ width: `${display}%`, backgroundColor: corBg }}
        />
      </div>
      <span className="status-value">{Math.round(valor)}</span>
    </div>
  );
}

const STAT_CONFIG: Record<NeedKey, { labelKey: keyof Translation; icon: React.ReactNode; cor: string; corBg: string; invert?: boolean }> = {
  saude: { labelKey: "statHealth", icon: <Heart size={14} />, cor: "#ef4444", corBg: "#dc2626" },
  fome: { labelKey: "statHunger", icon: <Utensils size={14} />, cor: "#f59e0b", corBg: "#d97706", invert: true },
  temperatura: { labelKey: "statTemp", icon: <Thermometer size={14} />, cor: "#06b6d4", corBg: "#0891b2" },
  sono: { labelKey: "statSleep", icon: <Moon size={14} />, cor: "#8b5cf6", corBg: "#7c3aed", invert: true },
  alcool: { labelKey: "statAlcohol", icon: <Wine size={14} />, cor: "#ec4899", corBg: "#db2777", invert: true },
  estresse: { labelKey: "statStress", icon: <Brain size={14} />, cor: "#f97316", corBg: "#ea580c", invert: true },
  drogas: { labelKey: "statDrugs", icon: <Pill size={14} />, cor: "#a855f7", corBg: "#9333ea", invert: true },
};

export function StatPanel({ stats }: { stats: Stats }) {
  const { t } = useI18n();
  const needs: NeedKey[] = ["saude", "fome", "temperatura", "sono", "alcool", "estresse", "drogas"];
  return (
    <div className="status-list">
      {needs.map((k) => {
        const cfg = STAT_CONFIG[k];
        return (
          <StatBar
            key={k}
            label={t[cfg.labelKey]}
            valor={stats[k]}
            icon={cfg.icon}
            cor={cfg.cor}
            corBg={cfg.corBg}
            invert={cfg.invert}
          />
        );
      })}
      <div className="status-money">
        <div className="status-label">
          <span className="status-money-icon"><DollarSign size={14} /></span>
          <span>{t.statMoney}</span>
        </div>
        <strong>R$ {stats.dinheiro}</strong>
      </div>
    </div>
  );
}
