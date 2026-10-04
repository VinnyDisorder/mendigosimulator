import type { GameState } from "@/game/types";
import { ITENS } from "@/game/constants";
import { totalReciclaveis } from "@/game/engine";
import { useI18n } from "@/i18n/I18nContext";
import { ITEM_NAME_KEYS } from "@/i18n/translations";
import { Trash2 } from "lucide-react";

interface InventoryProps {
  state: GameState;
  onUsar: (itemId: string) => void;
  onBeber: (itemId: string) => void;
}

export function Inventory({ state, onUsar, onBeber }: InventoryProps) {
  const { t } = useI18n();
  const itens = Object.entries(state.inventario).filter(([_, qtd]) => qtd > 0);
  const totalRec = totalReciclaveis(state);

  return (
    <div className="popup-panel">
      <div className="popup-intro">
        <span className="popup-kicker">{t.tabBag}</span>
        <span className="popup-hint">{totalRec}/{state.capacidade} {t.cargas}</span>
      </div>

      <div className="popup-recycle-bar">
        <div className="popup-recycle-track">
          <div className="popup-recycle-fill" style={{ width: `${state.capacidade > 0 ? (totalRec / state.capacidade) * 100 : 0}%` }} />
        </div>
        <div className="popup-recycle-stats">
          <span className="popup-recycle-chip" style={{ borderColor: "#1e3a5f", color: "#60a5fa", background: "#0f1d2e" }}>🧴 {t.pet}: {state.reciclaveis.pet}</span>
          <span className="popup-recycle-chip" style={{ borderColor: "#5f1e1e", color: "#f87171", background: "#2e0f0f" }}>🥫 {t.cans}: {state.reciclaveis.latas}</span>
          <span className="popup-recycle-chip" style={{ borderColor: "#1e4a5f", color: "#22d3ee", background: "#0f2a2e" }}>🍶 {t.glass}: {state.reciclaveis.vidro}</span>
        </div>
      </div>

      <div className="popup-divider"><span>{t.items}</span></div>
      {itens.length === 0 ? (
        <div className="popup-empty">{t.noItems}</div>
      ) : (
        <div className="popup-icon-grid popup-icon-grid-2">
          {itens.map(([id, qtd]) => {
            const item = ITENS[id];
            if (!item) return null;
            const consumivel = item.descartavel;
            const bebida = item.tipo === "bebida";
            const nomeKey = ITEM_NAME_KEYS[id];
            return (
              <div key={id} className="popup-row" style={{ cursor: "default" }}>
                <span className="popup-row-icon">{item.emoji}</span>
                <span className="popup-row-copy">
                  <strong>{nomeKey ? t[nomeKey] : item.nome}{qtd > 1 ? ` ×${qtd}` : ""}</strong>
                </span>
                {consumivel && (
                  <button
                    onClick={() => (bebida ? onBeber(id) : onUsar(id))}
                    disabled={!state.vivo}
                    className="popup-row-action"
                  >
                    {bebida ? t.drinkBtn : t.useBtn}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ReciclavelBar({ state, onVender }: { state: GameState; onVender: () => void }) {
  const { t } = useI18n();
  const total = totalReciclaveis(state);
  const pct = state.capacidade > 0 ? (total / state.capacidade) * 100 : 0;
  return (
    <div className="popup-recycle-bar">
      <div className="popup-recycle-track">
        <div className="popup-recycle-fill" style={{ width: `${pct}%` }} />
      </div>
      <button
        onClick={onVender}
        disabled={total === 0 || !state.vivo}
        className="popup-sell-btn"
      >
        <Trash2 size={16} />
        {t.sellAtJunkyard}
      </button>
    </div>
  );
}
