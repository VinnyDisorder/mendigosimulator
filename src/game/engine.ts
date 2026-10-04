import type { GameState, Clima, NeighborhoodId, GameEvent } from "./types";
import {
  MAX_STAT,
  DIA_HORA_INICIO,
  HORA_POR_ACAO,
  DIA_TOTAL_HORAS,
  CLIMAS,
  CLIMA_INFO,
  BAIRROS,
  ITENS,
  RECICLAGEM_TAXAS,
  CAPACIDADE_BASE,
  CAPACIDADE_MOCHILA,
  CAPACIDADE_CARRINHO,
  CAPACIDADE_BICICLETA,
  CUSTO_DOCUMENTOS,
  CUSTO_APARTAMENTO,
  SALARIO_DIARIO,
  DIAS_REABILITACAO,
} from "./constants";
import {
  clampStat,
  clampDinheiro,
  addLog,
  ganharDinheiro,
  perderDinheiro,
  addReciclaveis,
  addInventario,
  totalReciclaveis,
  capacidadeDisponivel,
} from "./engine-helpers";
import { criarEventos } from "./events";
import type { Translation } from "@/i18n/translations";
import { ITEM_NAME_KEYS, WEATHER_KEYS } from "@/i18n/translations";

export function criarEstadoInicial(t: Translation): GameState {
  return {
    dia: 1,
    hora: DIA_HORA_INICIO,
    clima: "ensolarado",
    bairro: "rodoviaria",
    stats: {
      saude: 80,
      fome: 20,
      temperatura: 60,
      sono: 15,
      alcool: 0,
      estresse: 30,
      dinheiro: 5,
      drogas: 0,
    },
    reciclaveis: { pet: 0, latas: 0, vidro: 0 },
    inventario: {},
    capacidade: CAPACIDADE_BASE,
    mensagem: t.msgInitial,
    eventoAtivo: null,
    eventosHoje: 0,
    policialAlerta: 0,
    vivo: true,
    venceu: false,
    diasSobrevividos: 0,
    conquistas: [],
    ultimasAcoes: [],
    documentos: false,
    emprego: false,
    apartamento: false,
    drogas: 0,
    emReabilitacao: false,
    diasReabilitacao: 0,
    diasLimpo: 0,
  };
}

function avancarHora(s: GameState, horas: number, t: Translation): GameState {
  let novaHora = s.hora + horas;
  let dia = s.dia;
  let dormiu = false;

  while (novaHora >= DIA_TOTAL_HORAS) {
    novaHora -= DIA_TOTAL_HORAS;
    dia += 1;
    dormiu = true;
  }

  let ns: GameState = { ...s, hora: Math.round(novaHora), dia };

  if (dormiu) {
    ns = passarNoite(ns, t);
  }

  ns = aplicarDecaimento(ns, horas, t);
  return ns;
}

function passarNoite(s: GameState, t: Translation): GameState {
  let ns = { ...s, diasSobrevividos: s.diasSobrevividos + 1, eventosHoje: 0 };

  if (ns.emprego) {
    const salario = SALARIO_DIARIO;
    ns = ganharDinheiro(ns, salario);
    ns = addLog(ns, `${t.msgSalary} R$${salario}.`, "bom");
  }

  if (ns.emReabilitacao) {
    ns = { ...ns, diasReabilitacao: ns.diasReabilitacao + 1 };
    ns = { ...ns, stats: { ...ns.stats, drogas: clampStat(ns.stats.drogas - 8), estresse: clampStat(ns.stats.estresse - 5), saude: clampStat(ns.stats.saude + 3) } };
    if (ns.diasReabilitacao >= DIAS_REABILITACAO) {
      ns = { ...ns, emReabilitacao: false, stats: { ...ns.stats, drogas: 0 } };
      ns = addLog(ns, t.msgRehabDone, "bom");
    } else {
      ns = addLog(ns, `${t.msgRehabProgress} ${ns.diasReabilitacao} ${t === translations.pt ? "de" : "of"} ${DIAS_REABILITACAO}.`, "info");
    }
  }

  if (ns.stats.drogas < 10 && !ns.emReabilitacao) {
    ns = { ...ns, diasLimpo: ns.diasLimpo + 1 };
  } else {
    ns = { ...ns, diasLimpo: 0 };
  }
  const bairro = BAIRROS[s.bairro];
  const temCobertor = !!ns.inventario.cobertor;
  const temRoupa = !!ns.inventario.roupa;
  const tempClima = CLIMA_INFO[ns.clima].modTemp;

  let dano = 0;
  if (tempClima < 0 && !temCobertor && !temRoupa) {
    dano += Math.abs(tempClima) * 0.6;
  }
  if (tempClima < -10 && !temCobertor) {
    dano += 10;
  }

  if (dano > 0) {
    ns = { ...ns, stats: { ...ns.stats, saude: clampStat(ns.stats.saude - dano) } };
    ns = addLog(ns, `${t.msgColdNight} ${Math.round(dano)} ${t === translations.pt ? "de saúde." : "health."}`, "ruim");
  }

  const riscoFurto = bairro.furto;
  if (Math.random() < riscoFurto) {
    const petPerda = Math.min(ns.reciclaveis.pet, 3);
    const latasPerda = Math.min(ns.reciclaveis.latas, 3);
    if (petPerda + latasPerda > 0) {
      ns = { ...ns, reciclaveis: { ...ns.reciclaveis, pet: ns.reciclaveis.pet - petPerda, latas: ns.reciclaveis.latas - latasPerda } };
      ns = addLog(ns, t.msgRobbed, "ruim");
    }
  }

  ns = { ...ns, stats: { ...ns.stats, sono: clampStat(ns.stats.sono - 30), fome: clampStat(ns.stats.fome + 15) } };
  ns = addLog(ns, `${t.msgSlept} ${ns.dia}.`, "info");
  return ns;
}

function aplicarDecaimento(s: GameState, horas: number, t: Translation): GameState {
  const fator = horas / HORA_POR_ACAO;
  let ns = { ...s, stats: { ...s.stats } };

  ns.stats.fome = clampStat(ns.stats.fome + 6 * fator);
  ns.stats.sono = clampStat(ns.stats.sono + 5 * fator);
  ns.stats.estresse = clampStat(ns.stats.estresse + 2 * fator);

  const tempClima = CLIMA_INFO[ns.clima].modTemp;
  const temRoupa = !!ns.inventario.roupa ? 25 : 0;
  const temCobertor = !!ns.inventario.cobertor ? 20 : 0;
  const tempAlvo = 50 + tempClima + temRoupa + temCobertor;
  ns.stats.temperatura = clampStat(ns.stats.temperatura + (tempAlvo - ns.stats.temperatura) * 0.3 * fator);

  if (ns.stats.fome >= 90) ns.stats.saude = clampStat(ns.stats.saude - 3 * fator);
  if (ns.stats.temperatura <= 10) ns.stats.saude = clampStat(ns.stats.saude - 2 * fator);
  if (ns.stats.sono >= 95) ns.stats.saude = clampStat(ns.stats.saude - 2 * fator);
  if (ns.stats.estresse >= 90) ns.stats.saude = clampStat(ns.stats.saude - 2 * fator);
  if (ns.stats.alcool >= 70) ns.stats.saude = clampStat(ns.stats.saude - 1.5 * fator);
  if (ns.stats.drogas >= 70) ns.stats.saude = clampStat(ns.stats.saude - 3 * fator);
  if (ns.stats.drogas >= 90) ns.stats.saude = clampStat(ns.stats.saude - 4 * fator);

  if (ns.stats.alcool > 0) ns.stats.alcool = clampStat(ns.stats.alcool - 1.5 * fator);
  if (ns.stats.drogas > 0) ns.stats.drogas = clampStat(ns.stats.drogas - 1 * fator);

  if (ns.stats.saude <= 0) {
    ns = { ...ns, vivo: false };
    ns = addLog(ns, t.msgDied, "ruim");
  }

  return ns;
}

function sortearClima(s: GameState): GameState {
  const r = Math.random();
  let novoClima: Clima;
  if (r < 0.35) novoClima = "ensolarado";
  else if (r < 0.55) novoClima = "nublado";
  else if (r < 0.75) novoClima = "chuva";
  else if (r < 0.85) novoClima = "calor";
  else if (r < 0.95) novoClima = "frio";
  else novoClima = "neve";
  return { ...s, clima: novoClima };
}

function ativarEvento(s: GameState, evento: GameEvent): GameState {
  return { ...s, eventoAtivo: evento, eventosHoje: s.eventosHoje + 1 };
}

function talvezEventoAleatorio(s: GameState, t: Translation): GameState {
  if (s.eventoAtivo || s.eventosHoje >= 3) return s;
  const eventos = criarEventos(t);
  if (s.stats.drogas >= 60 && Math.random() < 0.25) {
    const crise = eventos.find((e) => e.id === "crise_abstinencia");
    if (crise) return ativarEvento(s, crise);
  }
  if (s.stats.drogas < 30 && Math.random() < 0.12) {
    const traf = eventos.filter((e) => e.id === "traficante_oferece" || e.id === "viciado_oferece");
    const ev = traf[Math.floor(Math.random() * traf.length)];
    if (ev) return ativarEvento(s, ev);
  }
  if (!s.emprego && s.documentos && s.stats.saude >= 50 && Math.random() < 0.15) {
    const emp = eventos.find((e) => e.id === "oportunidade_emprego");
    if (emp) return ativarEvento(s, emp);
  }
  if (Math.random() < 0.20) {
    const gerais = eventos.filter(
      (e) =>
        !e.id.startsWith("traficante") &&
        !e.id.startsWith("viciado") &&
        !e.id.startsWith("crise") &&
        !e.id.startsWith("oportunidade") &&
        !e.id.startsWith("policial_ronda") &&
        !e.id.startsWith("bandido")
    );
    const personagens = eventos.filter((e) => e.id === "policial_ronda" || e.id === "bandido_ameaca" || e.id === "ong_assistente" || e.id === "viciado_desesperado" || e.id === "moradora_solidaria");
    const pool = Math.random() < 0.4 && personagens.length > 0 ? personagens : gerais;
    const evento = pool[Math.floor(Math.random() * pool.length)];
    return ativarEvento(s, evento);
  }
  return s;
}

function talvezPolicia(s: GameState, t: Translation): GameState {
  if (s.eventosHoje >= 3) return s;
  if (s.policialAlerta >= 100) {
    return encontrarPolicia(s, t);
  }
  const bairro = BAIRROS[s.bairro];
  const risco = bairro.policia * 15;
  if (Math.random() < risco / 100) {
    return encontrarPolicia(s, t);
  }
  return s;
}

function encontrarPolicia(s: GameState, t: Translation): GameState {
  const evento: GameEvent = {
    id: "policia",
    nome: t.evPoliciaName,
    emoji: "🚔",
    descricao: t.evPoliciaDesc,
    speaker: "Policial",
    speakerRole: "Police Officer",
    portrait: "police",
    opcoes: [
      {
        texto: t.evPoliciaOpt1,
        resolver: (st) => {
          if (Math.random() > 0.35) {
            const ns = { ...st, policialAlerta: Math.max(0, st.policialAlerta - 30) };
            return { state: addLog(ns, t.evPoliciaLog1a, "bom"), log: t.evPoliciaLog1a };
          }
          const ns = { ...st, policialAlerta: 100 };
          return { state: addLog(ns, t.evPoliciaLog1b, "ruim"), log: t.evPoliciaLog1b };
        },
      },
      {
        texto: t.evPoliciaOpt2,
        resolver: (st) => {
          if (Math.random() > 0.45) {
            const ns = { ...st, policialAlerta: Math.max(0, st.policialAlerta - 20), stats: { ...st.stats, sono: clampStat(st.stats.sono + 12) } };
            return { state: addLog(ns, t.evPoliciaLog2a, "bom"), log: t.evPoliciaLog2a };
          }
          const petPerda = Math.min(st.reciclaveis.pet, 5);
          const latasPerda = Math.min(st.reciclaveis.latas, 5);
          const ns = { ...st, reciclaveis: { ...st.reciclaveis, pet: st.reciclaveis.pet - petPerda, latas: st.reciclaveis.latas - latasPerda }, policialAlerta: 0 };
          return { state: addLog(ns, t.evPoliciaLog2b, "ruim"), log: t.evPoliciaLog2b };
        },
      },
      {
        texto: t.evPoliciaOpt3,
        resolver: (st) => {
          if (Math.random() > 0.4) {
            const ns = { ...st, policialAlerta: Math.max(0, st.policialAlerta - 25) };
            return { state: addLog(ns, t.evPoliciaLog3a, "bom"), log: t.evPoliciaLog3a };
          }
          const ns = { ...st, policialAlerta: 100 };
          return { state: addLog(ns, t.evPoliciaLog3b, "ruim"), log: t.evPoliciaLog3b };
        },
      },
      {
        texto: t.evPoliciaOpt4,
        resolver: (st) => {
          const petPerda = Math.min(st.reciclaveis.pet, 4);
          const latasPerda = Math.min(st.reciclaveis.latas, 4);
          const ns = { ...st, reciclaveis: { ...st.reciclaveis, pet: st.reciclaveis.pet - petPerda, latas: st.reciclaveis.latas - latasPerda }, policialAlerta: 0, stats: { ...st.stats, estresse: clampStat(st.stats.estresse + 15) } };
          const bairros: NeighborhoodId[] = ["centro", "rodoviaria", "parque", "residencial", "comercial"];
          const novoBairro = bairros[Math.floor(Math.random() * bairros.length)];
          const ns2 = { ...ns, bairro: novoBairro };
          return { state: addLog(ns2, t.evPoliciaLog4, "ruim"), log: t.evPoliciaLog4 };
        },
      },
    ],
  };
  return ativarEvento(s, evento);
}

function recalcularCapacidade(s: GameState): GameState {
  let cap = CAPACIDADE_BASE;
  if (s.inventario.bicicleta) cap = CAPACIDADE_BICICLETA;
  else if (s.inventario.carrinho) cap = CAPACIDADE_CARRINHO;
  else if (s.inventario.mochila) cap = CAPACIDADE_MOCHILA;
  return { ...s, capacidade: cap };
}

function depoisDaAcao(s: GameState, horas: number, t: Translation): GameState {
  let ns = avancarHora(s, horas, t);
  ns = recalcularCapacidade(ns);
  if (ns.vivo && !ns.eventoAtivo) {
    ns = talvezPolicia(ns, t);
  }
  if (ns.vivo && !ns.eventoAtivo) {
    ns = talvezEventoAleatorio(ns, t);
  }
  return ns;
}

export type Acao =
  | { tipo: "coletar" }
  | { tipo: "pedir" }
  | { tipo: "procurar_comida" }
  | { tipo: "dormir" }
  | { tipo: "beber"; itemId: string }
  | { tipo: "usar_item"; itemId: string }
  | { tipo: "comprar"; itemId: string }
  | { tipo: "vender_reciclaveis" }
  | { tipo: "mudar_bairro"; bairro: NeighborhoodId }
  | { tipo: "resolver_evento"; indice: number }
  | { tipo: "bico" }
  | { tipo: "novo_dia" }
  | { tipo: "tirar_documentos" }
  | { tipo: "trabalhar" }
  | { tipo: "alugar_apartamento" }
  | { tipo: "entrar_reabilitacao" }
  | { tipo: "ir_hospital" };

export function executarAcao(state: GameState, acao: Acao, t: Translation): GameState {
  if (!state.vivo) return state;
  let s = { ...state };

  if (acao.tipo === "resolver_evento" && s.eventoAtivo) {
    const opcao = s.eventoAtivo.opcoes[acao.indice];
    if (!opcao) return s;
    const resultado = opcao.resolver(s);
    s = { ...resultado.state, eventoAtivo: null };
    s = addLog(s, resultado.log, "info");
    s = depoisDaAcao(s, HORA_POR_ACAO, t);
    return s;
  }

  if (s.eventoAtivo) {
    return s;
  }

  switch (acao.tipo) {
    case "coletar": {
      const bairro = BAIRROS[s.bairro];
      const espaco = capacidadeDisponivel(s);
      if (espaco <= 0) {
        s = addLog(s, t.msgNoSpace, "neutro");
        return s;
      }
      const eficiencia = bairro.reciclavel;
      const bonus = s.inventario.carrinho ? 1.5 : s.inventario.bicicleta ? 1.8 : s.inventario.mochila ? 1.2 : 1;
      const pet = Math.floor((Math.random() * 3 + 1) * eficiencia * bonus);
      const latas = Math.floor((Math.random() * 2 + 1) * eficiencia * bonus);
      const vidro = Math.floor((Math.random() * 2) * eficiencia * bonus);
      const total = Math.min(pet + latas + vidro, espaco);
      const petF = Math.min(pet, total);
      const latasF = Math.min(latas, total - petF);
      const vidroF = Math.min(vidro, total - petF - latasF);
      s = addReciclaveis(s, { pet: petF, latas: latasF, vidro: vidroF });
      s = { ...s, stats: { ...s.stats, sono: clampStat(s.stats.sono + 8), fome: clampStat(s.stats.fome + 5), estresse: clampStat(s.stats.estresse + 3) } };
      s = addLog(s, `${t.msgCollected} ${petF} ${t.pet}, ${latasF} ${t.cans.toLowerCase()}, ${vidroF} ${t.glass.toLowerCase()}.`, "bom");
      s = depoisDaAcao(s, HORA_POR_ACAO, t);
      return s;
    }

    case "pedir": {
      const bairro = BAIRROS[s.bairro];
      const eficiencia = bairro.dinheiro;
      const r = Math.random();
      if (r < bairro.movimento * 0.4) {
        const ganho = Math.floor((Math.random() * 8 + 2) * eficiencia);
        s = ganharDinheiro(s, ganho);
        s = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 5) } };
        s = addLog(s, `${t.msgBegGain} R$${ganho}!`, "bom");
      } else if (r < bairro.movimento * 0.6) {
        s = addLog(s, t.msgBegIgnored, "neutro");
        s = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 8) } };
      } else if (r < bairro.movimento * 0.75) {
        s = { ...s, policialAlerta: s.policialAlerta + 25 };
        s = addLog(s, t.msgBegComplaint, "ruim");
        s = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 12) } };
      } else {
        s = addLog(s, t.msgBegNothing, "neutro");
        s = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 6) } };
      }
      void bairro;
      s = depoisDaAcao(s, HORA_POR_ACAO, t);
      return s;
    }

    case "procurar_comida": {
      const bairro = BAIRROS[s.bairro];
      if (s.bairro === "residencial" && Math.random() < 0.35) {
        s = addInventario(s, "pao", 1);
        s = addLog(s, t.msgFoundBread, "bom");
      } else if (Math.random() < 0.25) {
        s = addInventario(s, "banana", 1);
        s = addLog(s, t.msgFoundBanana, "neutro");
      } else {
        s = { ...s, stats: { ...s.stats, fome: clampStat(s.stats.fome + 3), estresse: clampStat(s.stats.estresse + 5) } };
        s = addLog(s, t.msgNoFood, "ruim");
      }
      void bairro;
      s = depoisDaAcao(s, HORA_POR_ACAO, t);
      return s;
    }

    case "dormir": {
      const bairro = BAIRROS[s.bairro];
      const qualidade = bairro.sono;
      const horasDormir = 6;
      let ns = { ...s, stats: { ...s.stats, sono: clampStat(s.stats.sono - 50 * qualidade), estresse: clampStat(s.stats.estresse - 15 * qualidade) } };
      const bairroNome = t[NEIGHBORHOOD_NAME_KEYS_REF[bairro.id] as keyof Translation] ?? bairro.nome;
      ns = addLog(ns, `${t.msgRested} ${bairroNome}.`, "info");
      ns = depoisDaAcao(ns, horasDormir, t);
      return ns;
    }

    case "beber":
    case "usar_item": {
      const item = ITENS[acao.itemId];
      if (!item || !s.inventario[acao.itemId]) {
        s = addLog(s, t.msgNoItem, "neutro");
        return s;
      }
      let ns = addInventario(s, acao.itemId, -1);
      if (item.efeitos) {
        const stats = { ...ns.stats };
        for (const [k, v] of Object.entries(item.efeitos)) {
          if (k === "dinheiro") {
            stats.dinheiro = clampDinheiro(stats.dinheiro + (v as number));
          } else {
            (stats as Record<string, number>)[k] = clampStat((stats as Record<string, number>)[k] + (v as number));
          }
        }
        ns = { ...ns, stats };
      }
      const itemNome = ITEM_NAME_KEYS[acao.itemId] ? t[ITEM_NAME_KEYS[acao.itemId]] : item.nome;
      ns = addLog(ns, `${t.msgUsedItem} ${itemNome}.`, item.tipo === "bebida" && acao.tipo === "beber" ? "neutro" : "bom");

      if (acao.tipo === "beber" && ns.stats.alcool >= 85) {
        ns = addLog(ns, t.msgDrankTooMuch, "ruim");
        const petPerda = Math.min(ns.reciclaveis.pet, 3);
        const latasPerda = Math.min(ns.reciclaveis.latas, 3);
        ns = { ...ns, reciclaveis: { ...ns.reciclaveis, pet: ns.reciclaveis.pet - petPerda, latas: ns.reciclaveis.latas - latasPerda } };
        const dinheiroPerda = Math.min(ns.stats.dinheiro, Math.floor(Math.random() * 10));
        ns = perderDinheiro(ns, dinheiroPerda);
        ns = depoisDaAcao(ns, 8, t);
        return ns;
      }

      ns = depoisDaAcao(ns, HORA_POR_ACAO, t);
      return ns;
    }

    case "comprar": {
      const item = ITENS[acao.itemId];
      if (!item) return s;
      if (s.stats.dinheiro < item.preco) {
        const itemNome = ITEM_NAME_KEYS[acao.itemId] ? t[ITEM_NAME_KEYS[acao.itemId]] : item.nome;
        s = addLog(s, `${t.msgNoMoneyItem} ${itemNome} (R$${item.preco}).`, "ruim");
        return s;
      }
      let ns = perderDinheiro(s, item.preco);
      ns = addInventario(ns, acao.itemId, 1);
      const itemNome = ITEM_NAME_KEYS[acao.itemId] ? t[ITEM_NAME_KEYS[acao.itemId]] : item.nome;
      ns = addLog(ns, `${t.msgBoughtItem} ${itemNome} ${t === translations.pt ? "por" : "for"} R$${item.preco}.`, "bom");
      ns = recalcularCapacidade(ns);
      return ns;
    }

    case "vender_reciclaveis": {
      const { pet, latas, vidro } = s.reciclaveis;
      const total = pet + latas + vidro;
      if (total === 0) {
        s = addLog(s, t.msgNoRecyclables, "neutro");
        return s;
      }
      const valor = Math.floor(
        pet * RECICLAGEM_TAXAS.pet + latas * RECICLAGEM_TAXAS.latas + vidro * RECICLAGEM_TAXAS.vidro
      );
      let ns = ganharDinheiro(s, valor);
      ns = { ...ns, reciclaveis: { pet: 0, latas: 0, vidro: 0 } };
      ns = addLog(ns, `${t.msgSoldRecyclables} ${total} ${t === translations.pt ? "recicláveis no ferro-velho e ganhou" : "recyclables at the junkyard and earned"} R$${valor}!`, "bom");
      ns = depoisDaAcao(ns, HORA_POR_ACAO, t);
      return ns;
    }

    case "mudar_bairro": {
      if (acao.bairro === s.bairro) return s;
      const horas = s.inventario.bicicleta ? 0.5 : 1.5;
      let ns = { ...s, bairro: acao.bairro };
      const bairroNome = t[NEIGHBORHOOD_NAME_KEYS_REF[acao.bairro] as keyof Translation] ?? BAIRROS[acao.bairro].nome;
      ns = addLog(ns, `${t.msgMovedTo} ${bairroNome}.`, "info");
      ns = depoisDaAcao(ns, horas, t);
      return ns;
    }

    case "bico": {
      const ganho = Math.floor(Math.random() * 15) + 8;
      let ns = ganharDinheiro(s, ganho);
      ns = { ...ns, stats: { ...ns.stats, sono: clampStat(ns.stats.sono + 20), fome: clampStat(ns.stats.fome + 15), estresse: clampStat(ns.stats.estresse + 10) } };
      ns = addLog(ns, `${t.msgOddJob} R$${ganho}!`, "bom");
      ns = depoisDaAcao(ns, HORA_POR_ACAO * 2, t);
      return ns;
    }

    case "novo_dia": {
      let ns = sortearClima(s);
      ns = addLog(ns, `${t.msgNewDay} ${t[WEATHER_KEYS[ns.clima]]}.`, "info");
      return ns;
    }

    case "tirar_documentos": {
      if (s.documentos) {
        s = addLog(s, t.msgAlreadyHasDocs, "neutro");
        return s;
      }
      if (s.stats.dinheiro < CUSTO_DOCUMENTOS) {
        s = addLog(s, `${t.msgNeedMoneyDocs} R$${CUSTO_DOCUMENTOS} ${t === translations.pt ? "para tirar a segunda via dos documentos." : "to get a second copy of your documents."}`, "ruim");
        return s;
      }
      let ns = perderDinheiro(s, CUSTO_DOCUMENTOS);
      ns = { ...ns, documentos: true };
      ns = addLog(ns, t.msgGotDocs, "bom");
      ns = depoisDaAcao(ns, HORA_POR_ACAO * 2, t);
      return ns;
    }

    case "trabalhar": {
      if (!s.emprego) {
        s = addLog(s, t.msgNoJob, "ruim");
        return s;
      }
      const ganho = SALARIO_DIARIO + Math.floor(Math.random() * 15);
      let ns = ganharDinheiro(s, ganho);
      ns = { ...ns, stats: { ...ns.stats, sono: clampStat(ns.stats.sono + 25), fome: clampStat(ns.stats.fome + 18), estresse: clampStat(ns.stats.estresse + 8), saude: clampStat(ns.stats.saude - 2) } };
      ns = addLog(ns, `${t.msgWorked} R${ganho}.`, "bom");
      if (ns.apartamento) {
        ns = { ...ns, venceu: true };
      }
      ns = depoisDaAcao(ns, HORA_POR_ACAO * 3, t);
      return ns;
    }

    case "alugar_apartamento": {
      if (s.apartamento) {
        s = addLog(s, t.msgAlreadyHasApt, "neutro");
        return s;
      }
      if (!s.emprego) {
        s = addLog(s, t.msgNeedJobApt, "ruim");
        return s;
      }
      if (s.stats.dinheiro < CUSTO_APARTAMENTO) {
        s = addLog(s, `${t.msgNeedMoneyApt} R$${CUSTO_APARTAMENTO} ${t === translations.pt ? "para alugar um apartamento simples." : "to rent a simple apartment."}`, "ruim");
        return s;
      }
      let ns = perderDinheiro(s, CUSTO_APARTAMENTO);
      ns = { ...ns, apartamento: true, stats: { ...ns.stats, estresse: clampStat(ns.stats.estresse - 50), saude: clampStat(ns.stats.saude + 20), temperatura: clampStat(ns.stats.temperatura + 40) } };
      ns = addLog(ns, t.msgRentedApt, "bom");
      return ns;
    }

    case "entrar_reabilitacao": {
      if (s.emReabilitacao) {
        s = addLog(s, t.msgAlreadyInRehab, "neutro");
        return s;
      }
      let ns = { ...s, emReabilitacao: true, diasReabilitacao: 0, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 10) } };
      ns = addLog(ns, t.msgEnteredRehab, "bom");
      ns = depoisDaAcao(ns, HORA_POR_ACAO, t);
      return ns;
    }

    case "ir_hospital": {
      const r = Math.random();
      const filaCurta = r < 0.35;
      const filaMedia = r >= 0.35 && r < 0.7;
      const horasFila = filaCurta ? 2 : filaMedia ? 5 : 9;
      const atendido = Math.random() < (filaCurta ? 0.85 : filaMedia ? 0.6 : 0.4);
      let ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 10), sono: clampStat(s.stats.sono + horasFila * 0.8), fome: clampStat(s.stats.fome + horasFila * 0.5) } };
      if (atendido) {
        const cura = filaCurta ? 35 : filaMedia ? 28 : 22;
        ns = { ...ns, stats: { ...ns.stats, saude: clampStat(ns.stats.saude + cura), estresse: clampStat(ns.stats.estresse - 15) } };
        ns = addLog(ns, `${t.msgHospitalAttended} ${horasFila}h ${t === translations.pt ? "na fila do hospital público e foi atendido. Recuperou" : "in the public hospital queue and were seen. Recovered"} ${cura} ${t === translations.pt ? "de saúde." : "health."}`, "bom");
      } else {
        ns = addLog(ns, `${t.msgHospitalNotAttended} ${horasFila}h ${t === translations.pt ? "na fila, mas não conseguiu ser atendido hoje. Volte amanhã." : "in the queue, but couldn't be seen today. Come back tomorrow."}`, "ruim");
      }
      ns = depoisDaAcao(ns, horasFila, t);
      return ns;
    }

    default:
      return s;
  }
}

import { translations, NEIGHBORHOOD_NAME_KEYS } from "@/i18n/translations";

const NEIGHBORHOOD_NAME_KEYS_REF = NEIGHBORHOOD_NAME_KEYS;

export { totalReciclaveis, capacidadeDisponivel };
