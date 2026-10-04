import type { GameState, NeighborhoodId } from "@/game/types";
import { BAIRROS } from "@/game/constants";
import { Building2, ShieldPlus } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { NEIGHBORHOOD_NAME_KEYS } from "@/i18n/translations";

interface CityMapProps {
  state: GameState;
  onMudarBairro: (bairro: NeighborhoodId) => void;
  onIrHospital: () => void;
}

export function CityMap({ state, onMudarBairro, onIrHospital }: CityMapProps) {
  const { t } = useI18n();
  const bairros = Object.values(BAIRROS);

  return (
    <div className="popup-panel">
      <div className="popup-intro">
        <span className="popup-kicker">{t.tabCity}</span>
        <span className="popup-hint">{t.sidebarLocation}</span>
      </div>

      <div className="popup-icon-grid popup-icon-grid-5">
        {bairros.map((bairro) => {
          const ativo = state.bairro === bairro.id;
          const nome = t[NEIGHBORHOOD_NAME_KEYS[bairro.id]] as string ?? bairro.nome;
          return (
            <button
              key={bairro.id}
              type="button"
              onClick={() => onMudarBairro(bairro.id as NeighborhoodId)}
              disabled={ativo || !state.vivo}
              className={`popup-icon ${ativo ? "popup-icon-active" : ""}`}
              style={ativo ? { borderColor: bairro.cor, boxShadow: `0 0 18px ${bairro.cor}66` } : undefined}
              title={nome}
            >
              <span className="popup-emoji">{bairro.emoji}</span>
              <span>{nome}</span>
            </button>
          );
        })}
      </div>

      <div className="popup-divider"><span>{t.publicServices}</span></div>
      <button
        type="button"
        onClick={onIrHospital}
        disabled={!state.vivo}
        className="popup-row"
        style={{ borderColor: "#633b3b", background: "#211617" }}
      >
        <span className="popup-row-icon" style={{ color: "#e77d70" }}><Building2 size={22} /></span>
        <span className="popup-row-copy">
          <strong>{t.publicHospital}</strong>
          <small>{t.hospitalDesc}</small>
        </span>
        <ShieldPlus size={18} style={{ color: "#e77d70" }} />
      </button>
    </div>
  );
}
