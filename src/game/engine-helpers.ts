import type { GameState, LogEntry } from "./types";
import { MAX_STAT } from "./constants";

export function clampStat(v: number): number {
  return Math.max(0, Math.min(MAX_STAT, Math.round(v)));
}

export function clampDinheiro(v: number): number {
  return Math.max(0, Math.round(v));
}

let logId = 0;
export function addLog(s: GameState, texto: string, tipo: LogEntry["tipo"]): GameState {
  const entry: LogEntry = { id: logId++, texto, tipo, dia: s.dia, hora: s.hora };
  return { ...s, ultimasAcoes: [entry, ...s.ultimasAcoes].slice(0, 30) };
}

export function ganharDinheiro(s: GameState, valor: number): GameState {
  return { ...s, stats: { ...s.stats, dinheiro: clampDinheiro(s.stats.dinheiro + valor) } };
}

export function perderDinheiro(s: GameState, valor: number): GameState {
  return { ...s, stats: { ...s.stats, dinheiro: clampDinheiro(s.stats.dinheiro - valor) } };
}

export function addReciclaveis(s: GameState, r: { pet: number; latas: number; vidro: number }): GameState {
  return {
    ...s,
    reciclaveis: {
      pet: s.reciclaveis.pet + r.pet,
      latas: s.reciclaveis.latas + r.latas,
      vidro: s.reciclaveis.vidro + r.vidro,
    },
  };
}

export function addInventario(s: GameState, itemId: string, qtd: number): GameState {
  const inv = { ...s.inventario };
  inv[itemId] = (inv[itemId] || 0) + qtd;
  if (inv[itemId] <= 0) delete inv[itemId];
  return { ...s, inventario: inv };
}

export function totalReciclaveis(s: GameState): number {
  return s.reciclaveis.pet + s.reciclaveis.latas + s.reciclaveis.vidro;
}

export function capacidadeDisponivel(s: GameState): number {
  return s.capacidade - totalReciclaveis(s);
}
