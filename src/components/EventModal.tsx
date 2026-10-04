import type { GameState, LogEntry, GameEvent } from "@/game/types";
import { useI18n } from "@/i18n/I18nContext";

const TIPO_COR: Record<LogEntry["tipo"], string> = {
  bom: "text-green-400 border-green-700/40",
  ruim: "text-red-400 border-red-700/40",
  neutro: "text-stone-400 border-stone-700/40",
  info: "text-blue-400 border-blue-700/40",
};

const PORTRAIT_STYLES: Record<string, { frame: string; glow: string; label: string }> = {
  police: { frame: "#3b6fa8", glow: "rgba(59,111,168,.35)", label: "#6ba3e0" },
  mugger: { frame: "#a83b3b", glow: "rgba(168,59,59,.35)", label: "#e06b6b" },
  dealer: { frame: "#7a4ba8", glow: "rgba(122,75,168,.35)", label: "#b88de0" },
  addict: { frame: "#a87a3b", glow: "rgba(168,122,59,.35)", label: "#e0b86b" },
  ngo: { frame: "#3ba86a", glow: "rgba(59,168,106,.35)", label: "#6be0a3" },
  social_worker: { frame: "#3ba8a8", glow: "rgba(59,168,168,.35)", label: "#6be0e0" },
  thief: { frame: "#a86b3b", glow: "rgba(168,107,59,.35)", label: "#e0a06b" },
  manager: { frame: "#6a8a3b", glow: "rgba(106,138,59,.35)", label: "#a3c46b" },
  desperate_addict: { frame: "#a85b3b", glow: "rgba(168,91,59,.35)", label: "#e08b6b" },
  kind_resident: { frame: "#c47a3b", glow: "rgba(196,122,59,.35)", label: "#e8b86b" },
};

const DEFAULT_PORTRAIT = { frame: "#8a7a5b", glow: "rgba(138,122,91,.3)", label: "#d4c4a0" };

function getPortraitStyle(portrait: string | undefined) {
  if (!portrait) return DEFAULT_PORTRAIT;
  return PORTRAIT_STYLES[portrait] ?? DEFAULT_PORTRAIT;
}

const PORTRAIT_IMAGES: Record<string, string> = {
  police: "/assets/images/cop.jpg",
  mugger: "/assets/images/image copy.png",
  dealer: "/assets/images/z3.png",
  addict: "/assets/images/addicted.jpg",
  ngo: "/assets/images/ngo.jpg",
  social_worker: "/assets/images/z3.png",
  thief: "/assets/images/homeless.jpg",
  manager: "/assets/images/gerente.jpg",
  desperate_addict: "/assets/images/image.png",
  kind_resident: "/assets/images/geranny.jpg",
};

function getPortraitImage(portrait: string | undefined) {
  if (!portrait) return "/assets/images/image.png";
  return PORTRAIT_IMAGES[portrait] ?? "/assets/images/image.png";
}

function EventPortrait({ ev }: { ev: GameEvent }) {
  const style = getPortraitStyle(ev.portrait);
  const imgSrc = getPortraitImage(ev.portrait);
  const hasSpeaker = !!ev.speaker;

  if (!hasSpeaker) {
    return (
      <div className="event-portrait-emoji" style={{ borderColor: style.frame }}>
        <span className="text-4xl">{ev.emoji}</span>
      </div>
    );
  }

  return (
    <div className="event-portrait-wrap" style={{ "--frame-color": style.frame, "--glow-color": style.glow } as React.CSSProperties}>
      <div className="event-portrait-img" style={{ borderColor: style.frame, boxShadow: `0 0 24px ${style.glow}, inset 0 0 0 2px rgba(0,0,0,.3)` }}>
        <img src={imgSrc} alt={ev.speaker} className="event-portrait-pixel" />
        <div className="event-portrait-vignette" />
      </div>
    </div>
  );
}

export function EventModal({ state, onResolver }: { state: GameState; onResolver: (i: number) => void }) {
  if (!state.eventoAtivo) return null;
  const ev = state.eventoAtivo;
  return (
    <div className="game-overlay" style={{ zIndex: 90 }}>
      <div className="event-modal-card animate-slideUp">
        <div className="event-modal-header">
          <EventPortrait ev={ev} />
        </div>
        <div className="event-modal-body">
          <h2 className="event-modal-title">{ev.nome}</h2>
          <div className="event-dialogue-box">
            <p className="event-dialogue-text">{ev.descricao}</p>
          </div>
        </div>
        <div className="event-modal-choices">
          {ev.opcoes.map((op, i) => (
            <button
              key={i}
              onClick={() => onResolver(i)}
              className="event-choice-btn"
            >
              <span className="event-choice-arrow">▶</span>
              <span>{op.texto}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ActionLog({ logs }: { logs: LogEntry[] }) {
  const { t } = useI18n();
  return (
    <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
      {logs.length === 0 ? (
        <p className="text-xs text-stone-500 italic">{t.eventLogEmpty}</p>
      ) : (
        logs.map((l) => (
          <div key={l.id} className={`text-xs px-2 py-1 rounded border-l-2 ${TIPO_COR[l.tipo]} bg-stone-800/40`}>
            <span className="text-stone-500 mr-1.5">[D{l.dia} {Math.floor(l.hora).toString().padStart(2, "0")}h]</span>
            {l.texto}
          </div>
        ))
      )}
    </div>
  );
}
