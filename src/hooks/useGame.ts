import { useCallback, useRef, useState } from "react";
import type { GameState } from "@/game/types";
import { criarEstadoInicial, executarAcao, type Acao } from "@/game/engine";
import { useI18n } from "@/i18n/I18nContext";

const STORAGE_KEY = "street-survivor-save";

function carregar(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed.stats || !parsed.reciclaveis) return null;
    return { ...parsed, eventosHoje: parsed.eventosHoje ?? 0 };
  } catch {
    return null;
  }
}

export function useGame() {
  const { t } = useI18n();
  const [state, setState] = useState<GameState>(() => carregar() ?? criarEstadoInicial(t));
  const lockRef = useRef(false);

  const agir = useCallback((acao: Acao) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setState((prev) => executarAcao(prev, acao, t));
    setTimeout(() => {
      lockRef.current = false;
    }, 350);
  }, [t]);

  const liberarLock = useCallback(() => {
    lockRef.current = false;
  }, []);

  const reiniciar = useCallback(() => {
    const novo = criarEstadoInicial(t);
    setState(novo);
  }, [t]);

  return { state, agir, reiniciar, liberarLock };
}
