import { useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { useGame } from "@/hooks/useGame";
import { StatPanel } from "@/components/StatPanel";
import { CityMap } from "@/components/CityMap";
import { Inventory, ReciclavelBar } from "@/components/Inventory";
import { Shop } from "@/components/Shop";
import { EventModal, ActionLog } from "@/components/EventModal";
import { ActionButtons } from "@/components/ActionButtons";
import { ActionAnimation } from "@/components/ActionAnimation";
import { SplashScreen } from "@/components/SplashScreen";
import { MainMenu } from "@/components/MainMenu";
import { BAIRROS, CLIMA_INFO } from "@/game/constants";
import { NEIGHBORHOOD_NAME_KEYS, NEIGHBORHOOD_DESC_KEYS, WEATHER_KEYS } from "@/i18n/translations";
import type { NeighborhoodId, GameState } from "@/game/types";
import type { Acao } from "@/game/engine";
import { Sun, Cloud, CloudRain, ThermometerSun, Snowflake, RotateCcw, Skull, Home, Briefcase, FileText, HeartHandshake, Map, Backpack, Store, Gamepad2, Compass, Radio, X } from "lucide-react";
import { usePaywall } from "@/hooks/usePaywall";
import { PaywallOverlay } from "@/components/PaywallOverlay";

const SCENE_IMAGES: Record<NeighborhoodId, string> = {
  centro: "https://images.pexels.com/photos/17364663/pexels-photo-17364663.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  rodoviaria: "https://images.pexels.com/photos/26920674/pexels-photo-26920674.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  parque: "https://images.pexels.com/photos/9749100/pexels-photo-9749100.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  residencial: "https://images.pexels.com/photos/33984267/pexels-photo-33984267.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  comercial: "https://images.pexels.com/photos/17341188/pexels-photo-17341188.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
};

const CLIMA_ICON: Record<string, React.ReactNode> = {
  ensolarado: <Sun size={16} className="text-yellow-400" />,
  nublado: <Cloud size={16} className="text-stone-400" />,
  chuva: <CloudRain size={16} className="text-blue-400" />,
  calor: <ThermometerSun size={16} className="text-orange-400" />,
  frio: <ThermometerSun size={16} className="text-cyan-400" />,
  neve: <Snowflake size={16} className="text-cyan-200" />,
};

function horaLabel(hora: number): string {
  const h = Math.floor(hora);
  return `${h.toString().padStart(2, "0")}:${Math.round((hora - h) * 60).toString().padStart(2, "0")}`;
}

function periodoDia(hora: number, t: { periodMorning: string; periodAfternoon: string; periodEvening: string; periodNight: string }): { nome: string; cor: string } {
  if (hora >= 6 && hora < 12) return { nome: t.periodMorning, cor: "#fbbf24" };
  if (hora >= 12 && hora < 18) return { nome: t.periodAfternoon, cor: "#f59e0b" };
  if (hora >= 18 && hora < 21) return { nome: t.periodEvening, cor: "#ea580c" };
  return { nome: t.periodNight, cor: "#6366f1" };
}

type Tab = "acoes" | "cidade" | "mochila" | "loja" | "vida";
type Tela = "splash" | "menu" | "jogo";

function App() {
  const { t } = useI18n();
  const { state, agir, reiniciar, liberarLock } = useGame();
  const { unlocked, checkUnlock, openPayment } = usePaywall();
  const [tab, setTab] = useState<Tab | null>(null);
  const [animAcao, setAnimAcao] = useState<string | null>(null);
  const [tela, setTela] = useState<Tela>("splash");

  const shouldBlock = !unlocked && state.dia >= 2 && state.vivo && !state.venceu;

  const agirComAnim = (acao: Acao) => {
    setAnimAcao(acao.tipo);
    agir(acao);
  };

  const periodo = periodoDia(state.hora, t);
  const isBadEvent = state.eventoAtivo && (state.eventoAtivo.id === "policia" || state.eventoAtivo.id === "roubo_morador");

  if (tela === "splash") {
    return <SplashScreen onDismiss={() => setTela("menu")} />;
  }

  if (tela === "menu") {
    return (
      <MainMenu
        onNovoJogo={() => { reiniciar(); setTela("jogo"); }}
        onContinuar={() => setTela("jogo")}
      />
    );
  }

  return (
    <div className={`min-h-screen bg-[#07090d] text-stone-100 font-sans ${isBadEvent ? "animate-shake" : ""}`}>
      <div className="game-frame min-h-screen">
        <header className="game-topbar">
          <div className="game-brand">
            <span className="game-brand-mark"><Radio size={18} /></span>
            <div>
              <h1>{t.topbarTitle}</h1>
              <p>{t.topbarSubtitle}</p>
            </div>
          </div>
          <div className="game-clock" aria-label={`${t.dayLabel} ${state.dia}`}>
            <span className="game-clock-label">{t.dayLabel} {state.dia}</span>
            <strong>{horaLabel(state.hora)}</strong>
          </div>
          <div className="game-top-actions">
            <div className="game-weather">
              {CLIMA_ICON[state.clima]}
              <span>{t[WEATHER_KEYS[state.clima]]}</span>
            </div>
            <button
              onClick={() => {
                if (confirm(t.restartConfirm)) { reiniciar(); setTela("menu"); }
              }}
              className="game-icon-button"
              title={t.restart}
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </header>

      {/* Win screen */}
      {state.venceu && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="max-w-md w-full text-center bg-gradient-to-b from-green-950 to-stone-900 border border-green-700/50 rounded-2xl p-8 animate-slideUp">
            <Home size={48} className="mx-auto text-green-400 mb-3" />
            <h2 className="text-2xl font-bold text-green-400 mb-2">{t.winTitle}</h2>
            <p className="text-sm text-stone-300 mb-1">{t.winMsg1}</p>
            <p className="text-sm text-stone-300 mb-1">{t.winMsg2} <span className="text-amber-400 font-bold">{state.diasSobrevividos}</span> {t.winMsg3}</p>
            {state.diasLimpo > 0 && <p className="text-xs text-green-500 mb-1">{state.diasLimpo} {t.daysClean}.</p>}
            <p className="text-xs text-stone-500 mb-5 mt-3">{t.winMsg4}</p>
            <button
              onClick={() => { reiniciar(); setTela("menu"); }}
              className="px-6 py-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white font-semibold transition-colors"
            >
              {t.playAgain}
            </button>
          </div>
        </div>
      )}

      {/* Game over */}
      {!state.vivo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="max-w-sm w-full text-center bg-stone-900 border border-red-800/50 rounded-2xl p-8">
            <Skull size={48} className="mx-auto text-red-500 mb-3" />
            <h2 className="text-xl font-bold text-red-400 mb-2">{t.gameOverTitle}</h2>
            <p className="text-sm text-stone-400 mb-1">{t.gameOverMsg1} <span className="text-amber-400 font-bold">{state.diasSobrevividos}</span> {t.gameOverMsg2}</p>
            <p className="text-xs text-stone-500 mb-5">{t.gameOverMsg3}</p>
            <button
              onClick={() => { reiniciar(); setTela("menu"); }}
              className="px-6 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold transition-colors"
            >
              {t.restartBtn}
            </button>
          </div>
        </div>
      )}

      {/* Paywall */}
      {shouldBlock && (
        <PaywallOverlay onCheck={checkUnlock} onOpenPayment={openPayment} day={state.dia} />
      )}

      {/* Event modal */}
      <EventModal state={state} onResolver={(i) => agirComAnim({ tipo: "resolver_evento", indice: i })} />
      <ActionAnimation acaoTipo={animAcao} onComplete={() => { setAnimAcao(null); liberarLock(); }} />

      <main className="game-main">
        <div className="game-hero-grid">
          <section className="scene-panel">
            <div className="panel-kicker"><span>{t.sidebarLocation}</span><span>{periodo.nome}</span></div>
            <div className="scene-image-wrap">
              <img src={SCENE_IMAGES[state.bairro]} alt={t[NEIGHBORHOOD_NAME_KEYS[state.bairro]]} className="scene-image" draggable={false} />
              <div className="scene-vignette" />
              <div className="scene-location-tag">
                <span className="scene-location-dot" />
                <span>{t[NEIGHBORHOOD_NAME_KEYS[state.bairro]]}</span>
              </div>
            </div>
          </section>

          <aside className="game-briefing-column">
            <section className="briefing-panel">
              <div className="panel-kicker"><span>{t.sidebarDiary}</span><span className="panel-kicker-live">LIVE</span></div>
              <p className="briefing-message">{state.ultimasAcoes.length > 0 ? state.ultimasAcoes[0].texto : state.mensagem}</p>
              <div className="briefing-rule" />
              <div className="briefing-log">
                <ActionLog logs={state.ultimasAcoes} />
              </div>
              <div className="briefing-badges">
                {state.documentos && <Badge icon={<FileText size={11} />} label={t.badgeDocs} color="blue" />}
                {state.emprego && <Badge icon={<Briefcase size={11} />} label={t.badgeJob} color="green" />}
                {state.emReabilitacao && <Badge icon={<HeartHandshake size={11} />} label={t.badgeRehab} color="purple" />}
                {state.diasLimpo >= 3 && <Badge icon={<HeartHandshake size={11} />} label={`${state.diasLimpo}${t.badgeDaysClean}`} color="green" />}
              </div>
            </section>

            <section className="stats-panel">
              <div className="panel-kicker"><span>{t.sidebarStatus}</span><span style={{ color: periodo.cor }}>{periodo.nome}</span></div>
              <StatPanel stats={state.stats} />
            </section>
          </aside>
        </div>

        <section className="game-console-panel">
          <nav className="game-tabs" aria-label="Game navigation">
            {([
              ["acoes", t.tabActions, <Gamepad2 size={18} />],
              ["cidade", t.tabCity, <Map size={18} />],
              ["mochila", t.tabBag, <Backpack size={18} />],
              ["loja", t.tabShop, <Store size={18} />],
              ["vida", t.tabLife, <Compass size={18} />],
            ] as [Tab, string, React.ReactNode][]).map(([tId, label, icon]) => (
              <button key={tId} onClick={() => setTab(tId)} className={`game-tab ${tab === tId ? "game-tab-active" : ""}`}>
                {icon}<span>{label}</span>
              </button>
            ))}
          </nav>
        </section>
      </main>

      {/* Overlay windows */}
      {tab && (
        <div className="game-overlay" onClick={() => setTab(null)}>
          <div className="game-overlay-window" onClick={(e) => e.stopPropagation()}>
            <div className="game-overlay-header">
              <h2 className="game-overlay-title">
                {tab === "acoes" && <><Gamepad2 size={18} /> {t.tabActions}</>}
                {tab === "cidade" && <><Map size={18} /> {t.tabCity}</>}
                {tab === "mochila" && <><Backpack size={18} /> {t.tabBag}</>}
                {tab === "loja" && <><Store size={18} /> {t.tabShop}</>}
                {tab === "vida" && <><Compass size={18} /> {t.tabLife}</>}
              </h2>
              <button onClick={() => setTab(null)} className="game-overlay-close"><X size={18} /></button>
            </div>
            <div className="game-overlay-body">
              {tab === "acoes" && (
                <div className="popup-panel">
                  <div className="popup-intro">
                    <span className="popup-kicker">{t.tabActions}</span>
                    <span className="popup-hint">{t.whatToDoNow}</span>
                  </div>
                  <ActionButtons
                    state={state}
                    onColetar={() => { agirComAnim({ tipo: "coletar" }); setTab(null); }}
                    onPedir={() => { agirComAnim({ tipo: "pedir" }); setTab(null); }}
                    onProcurarComida={() => { agirComAnim({ tipo: "procurar_comida" }); setTab(null); }}
                    onDormir={() => { agirComAnim({ tipo: "dormir" }); setTab(null); }}
                    onBico={() => { agirComAnim({ tipo: "bico" }); setTab(null); }}
                  />
                  <div className="popup-divider"><span>{t.recyclables}</span></div>
                  <ReciclavelBar state={state} onVender={() => { agirComAnim({ tipo: "vender_reciclaveis" }); setTab(null); }} />
                </div>
              )}
              {tab === "cidade" && (
                <CityMap state={state} onMudarBairro={(b: NeighborhoodId) => { agirComAnim({ tipo: "mudar_bairro", bairro: b }); setTab(null); }} onIrHospital={() => { agirComAnim({ tipo: "ir_hospital" }); setTab(null); }} />
              )}
              {tab === "mochila" && (
                <Inventory state={state} onUsar={(id) => { agirComAnim({ tipo: "usar_item", itemId: id }); setTab(null); }} onBeber={(id) => { agirComAnim({ tipo: "beber", itemId: id }); setTab(null); }} />
              )}
              {tab === "loja" && <Shop state={state} onComprar={(id) => { agirComAnim({ tipo: "comprar", itemId: id }); setTab(null); }} />}
              {tab === "vida" && <VidaTab state={state} agirComAnim={agirComAnim} t={t} onClose={() => setTab(null)} />}
            </div>
          </div>
        </div>
      )}

      <footer className="game-footer">
        <span>© ZUBA PLAY</span><span>{t.footer}</span><span>v1.0</span>
      </footer>
      </div>
    </div>
  );
}

function Badge({ icon, label, color }: { icon: React.ReactNode; label: string; color: string }) {
  const colors: Record<string, string> = {
    blue: "bg-blue-900/40 border-blue-700/50 text-blue-300",
    green: "bg-green-900/40 border-green-700/50 text-green-300",
    purple: "bg-purple-900/40 border-purple-700/50 text-purple-300",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${colors[color]}`}>
      {icon} {label}
    </span>
  );
}

function VidaTab({ state, agirComAnim, t, onClose }: { state: GameState; agirComAnim: (a: Acao) => void; t: ReturnType<typeof useI18n>["t"]; onClose: () => void }) {
  const act = (a: Acao) => { agirComAnim(a); onClose(); };
  return (
    <div className="popup-panel">
      <div className="popup-intro">
        <span className="popup-kicker">{t.tabLife}</span>
        <span className="popup-hint">{t.rebuildLife}</span>
      </div>
      <p className="popup-row-copy small" style={{ color: "#8d9991", fontSize: "12px", lineHeight: "1.4" }}>{t.rebuildDesc}</p>

      {/* Step 1: Documents */}
      <button
        onClick={() => act({ tipo: "tirar_documentos" })}
        disabled={!state.vivo || state.documentos || state.stats.dinheiro < 50}
        className="popup-row"
        style={state.documentos ? { borderColor: "#3a6a3a", background: "#16221c" } : undefined}
      >
        <span className="popup-row-icon">📄</span>
        <span className="popup-row-copy">
          <strong>{t.stepDocuments}</strong>
          <small>{t.stepDocumentsDesc}</small>
        </span>
        <span className="popup-row-meta">
          {state.documentos ? <span className="popup-row-tag">{t.done}</span> : <span className="popup-row-price popup-row-price-dim">R$50</span>}
        </span>
      </button>

      {/* Step 2: Job */}
      {state.documentos && (
        <>
          <div className="popup-divider"><span>{t.stepJob}</span></div>
          {state.emprego ? (
            <div className="popup-row" style={{ cursor: "default", borderColor: "#3a6a3a", background: "#16221c" }}>
              <span className="popup-row-icon">💼</span>
              <span className="popup-row-copy">
                <strong>{t.stepJob}</strong>
                <small>{t.stepJobDesc}</small>
              </span>
              <span className="popup-row-meta"><span className="popup-row-tag">{t.done}</span></span>
            </div>
          ) : (
            <div className="popup-row" style={{ cursor: "default", borderColor: "#5f4a1e", background: "#221c10" }}>
              <span className="popup-row-icon">💼</span>
              <span className="popup-row-copy">
                <strong>{t.stepJob}</strong>
                <small>{t.stepJobDesc}</small>
              </span>
            </div>
          )}
          {state.emprego && (
            <button onClick={() => act({ tipo: "trabalhar" })} disabled={!state.vivo} className="popup-row">
              <span className="popup-row-icon">🔧</span>
              <span className="popup-row-copy"><strong>{t.workDay}</strong></span>
              <span className="popup-row-meta"><span className="popup-row-action">{t.workDay}</span></span>
            </button>
          )}
        </>
      )}

      {/* Step 3: Apartment */}
      {state.emprego && (
        <>
          <div className="popup-divider"><span>{t.stepApartment}</span></div>
          <button
            onClick={() => act({ tipo: "alugar_apartamento" })}
            disabled={!state.vivo || state.apartamento || state.stats.dinheiro < 300}
            className="popup-row"
            style={state.apartamento ? { borderColor: "#3a6a3a", background: "#16221c" } : undefined}
          >
            <span className="popup-row-icon">🏠</span>
            <span className="popup-row-copy">
              <strong>{t.stepApartment}</strong>
              <small>{t.stepApartmentDesc}</small>
            </span>
            <span className="popup-row-meta">
              {state.apartamento ? <span className="popup-row-tag">{t.done}</span> : <span className="popup-row-price popup-row-price-dim">R$300</span>}
            </span>
          </button>
        </>
      )}

      {/* Rehabilitation */}
      <div className="popup-divider"><span>{t.rehabilitation}</span></div>
      <button
        onClick={() => act({ tipo: "entrar_reabilitacao" })}
        disabled={!state.vivo || state.emReabilitacao || state.stats.drogas < 20}
        className="popup-row"
        style={state.emReabilitacao ? { borderColor: "#5f3a5f", background: "#221622" } : undefined}
      >
        <span className="popup-row-icon">🤝</span>
        <span className="popup-row-copy">
          <strong>{t.rehabilitation}</strong>
          <small>{t.rehabDesc}</small>
        </span>
        <span className="popup-row-meta">
          {state.emReabilitacao ? <span className="popup-row-tag">{t.dayLabel} {state.diasReabilitacao}/5</span> : <span className="popup-row-action">{state.stats.drogas < 20 ? t.noAddiction : t.enterRehab}</span>}
        </span>
      </button>

      {state.diasLimpo >= 3 && (
        <div className="popup-row" style={{ cursor: "default", borderColor: "#3a6a3a", background: "#16221c", justifyContent: "center" }}>
          <span className="popup-row-copy" style={{ textAlign: "center" }}>
            <strong style={{ color: "#4ade80" }}>{state.diasLimpo} {t.daysCleanMsg}</strong>
          </span>
        </div>
      )}
    </div>
  );
}

export default App;
