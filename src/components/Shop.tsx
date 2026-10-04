import type { GameState } from "@/game/types";
import { ITENS } from "@/game/constants";
import { useI18n } from "@/i18n/I18nContext";
import { ITEM_NAME_KEYS, ITEM_DESC_KEYS } from "@/i18n/translations";

interface ShopProps {
  state: GameState;
  onComprar: (itemId: string) => void;
}

const SHOP_IDS = [
  "banana", "pao", "marmita", "agua", "cafe",
  "cerveja", "cachaca", "cigarro", "remedio",
  "cobertor", "roupa", "mochila", "carrinho", "bicicleta",
  "crack", "maconha",
];

export function Shop({ state, onComprar }: ShopProps) {
  const { t } = useI18n();
  return (
    <div className="popup-panel">
      <div className="popup-intro">
        <span className="popup-kicker">{t.tabShop}</span>
        <span className="popup-hint">R$ {state.stats.dinheiro.toFixed(0)}</span>
      </div>
      <div className="popup-icon-grid popup-icon-grid-2">
        {SHOP_IDS.map((id) => {
          const item = ITENS[id];
          if (!item) return null;
          const pode = state.stats.dinheiro >= item.preco && state.vivo;
          const jaTem = !!state.inventario[id] && (item.tipo === "mochila" || item.tipo === "roupa" || item.tipo === "cobertor");
          const nomeKey = ITEM_NAME_KEYS[id];
          const descKey = ITEM_DESC_KEYS[id];
          return (
            <button
              key={id}
              onClick={() => onComprar(id)}
              disabled={!pode || jaTem}
              className="popup-row"
            >
              <span className="popup-row-icon">{item.emoji}</span>
              <span className="popup-row-copy">
                <strong>{nomeKey ? t[nomeKey] : item.nome}</strong>
                <small>{descKey ? t[descKey] : item.descricao}</small>
              </span>
              <span className="popup-row-meta">
                <span className={`popup-row-price ${pode ? "" : "popup-row-price-dim"}`}>R${item.preco}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
