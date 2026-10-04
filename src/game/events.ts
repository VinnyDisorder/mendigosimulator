import type { GameEvent, GameState } from "./types";
import { clampStat, addLog, ganharDinheiro, perderDinheiro, addReciclaveis, addInventario } from "./engine-helpers";
import type { Translation } from "@/i18n/translations";

export function criarEventos(t: Translation): GameEvent[] {
  return [
    {
      id: "festa_praca",
      nome: t.evFestaPracaName,
      emoji: "🎉",
      descricao: t.evFestaPracaDesc,
      opcoes: [
        {
          texto: t.evFestaPracaOpt1,
          resolver: (s) => {
            const ganho = Math.floor(Math.random() * 25) + 10;
            const ns = ganharDinheiro(s, ganho);
            return { state: addLog(ns, `${t.evFestaPracaLog1} R${ganho}!`, "bom"), log: `${t.evFestaPracaLog1} R${ganho}` };
          },
        },
        {
          texto: t.evFestaPracaOpt2,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, fome: clampStat(s.stats.fome - 35), estresse: clampStat(s.stats.estresse - 15) } };
            return { state: addLog(ns, t.evFestaPracaLog2, "bom"), log: t.evFestaPracaLog2 };
          },
        },
        {
          texto: t.evFestaPracaOpt3,
          resolver: (s) => {
            const ns = addReciclaveis(s, { pet: 5, latas: 8, vidro: 3 });
            return { state: addLog(ns, t.evFestaPracaLog3, "bom"), log: t.evFestaPracaLog3 };
          },
        },
      ],
    },
    {
      id: "chuva_forte",
      nome: t.evChuvaForteName,
      emoji: "🌧️",
      descricao: t.evChuvaForteDesc,
      opcoes: [
        {
          texto: t.evChuvaForteOpt1,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, temperatura: clampStat(s.stats.temperatura - 10), sono: clampStat(s.stats.sono + 10) } };
            return { state: addLog(ns, t.evChuvaForteLog1, "neutro"), log: t.evChuvaForteLog1 };
          },
        },
        {
          texto: t.evChuvaForteOpt2,
          resolver: (s) => {
            if (s.inventario.cobertor) {
              const ns = { ...s, stats: { ...s.stats, temperatura: clampStat(s.stats.temperatura - 2) } };
              return { state: addLog(ns, t.evChuvaForteLog2a, "bom"), log: t.evChuvaForteLog2a };
            }
            const ns = { ...s, stats: { ...s.stats, temperatura: clampStat(s.stats.temperatura - 18), saude: clampStat(s.stats.saude - 8) } };
            return { state: addLog(ns, t.evChuvaForteLog2b, "ruim"), log: t.evChuvaForteLog2b };
          },
        },
        {
          texto: t.evChuvaForteOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, temperatura: clampStat(s.stats.temperatura - 22), saude: clampStat(s.stats.saude - 12), estresse: clampStat(s.stats.estresse + 15) } };
            return { state: addLog(ns, t.evChuvaForteLog3, "ruim"), log: t.evChuvaForteLog3 };
          },
        },
      ],
    },
    {
      id: "onda_frio",
      nome: t.evOndaFrioName,
      emoji: "🥶",
      descricao: t.evOndaFrioDesc,
      opcoes: [
        {
          texto: t.evOndaFrioOpt1,
          resolver: (s) => {
            if (s.stats.dinheiro >= 35 && !s.inventario.roupa) {
              const ns = perderDinheiro(s, 35);
              const ns2 = addInventario(ns, "roupa", 1);
              const ns3 = { ...ns2, stats: { ...ns2.stats, temperatura: clampStat(ns2.stats.temperatura + 25) } };
              return { state: addLog(ns3, t.evOndaFrioLog1a, "bom"), log: t.evOndaFrioLog1a };
            }
            const ns = { ...s, stats: { ...s.stats, temperatura: clampStat(s.stats.temperatura - 25), saude: clampStat(s.stats.saude - 10) } };
            return { state: addLog(ns, t.evOndaFrioLog1b, "ruim"), log: t.evOndaFrioLog1b };
          },
        },
        {
          texto: t.evOndaFrioOpt2,
          resolver: (s) => {
            const bonus = s.inventario.cobertor ? 15 : 0;
            const ns = { ...s, stats: { ...s.stats, temperatura: clampStat(s.stats.temperatura + 10 + bonus) } };
            return { state: addLog(ns, t.evOndaFrioLog2, "neutro"), log: t.evOndaFrioLog2 };
          },
        },
      ],
    },
    {
      id: "roubo_morador",
      nome: t.evRouboName,
      emoji: "🔪",
      descricao: t.evRouboDesc,
      speaker: "Morador",
      speakerRole: "Homeless Man",
      portrait: "thief",
      opcoes: [
        {
          texto: t.evRouboOpt1,
          resolver: (s) => {
            if (s.stats.saude > 40 && Math.random() > 0.4) {
              const ns = { ...s, stats: { ...s.stats, saude: clampStat(s.stats.saude - 10), estresse: clampStat(s.stats.estresse + 20) } };
              return { state: addLog(ns, t.evRouboLog1a, "neutro"), log: t.evRouboLog1a };
            }
            const perda = Math.min(s.reciclaveis.pet, 5);
            const ns = { ...s, reciclaveis: { ...s.reciclaveis, pet: s.reciclaveis.pet - perda }, stats: { ...s.stats, saude: clampStat(s.stats.saude - 20), estresse: clampStat(s.stats.estresse + 30) } };
            return { state: addLog(ns, t.evRouboLog1b, "ruim"), log: t.evRouboLog1b };
          },
        },
        {
          texto: t.evRouboOpt2,
          resolver: (s) => {
            const perda = Math.min(s.reciclaveis.pet + s.reciclaveis.latas, 8);
            const petPerda = Math.min(s.reciclaveis.pet, Math.floor(perda / 2));
            const latasPerda = Math.min(s.reciclaveis.latas, perda - petPerda);
            const ns = { ...s, reciclaveis: { ...s.reciclaveis, pet: s.reciclaveis.pet - petPerda, latas: s.reciclaveis.latas - latasPerda } };
            return { state: addLog(ns, t.evRouboLog2, "neutro"), log: t.evRouboLog2 };
          },
        },
        {
          texto: t.evRouboOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, sono: clampStat(s.stats.sono + 15), estresse: clampStat(s.stats.estresse + 10) } };
            return { state: addLog(ns, t.evRouboLog3, "neutro"), log: t.evRouboLog3 };
          },
        },
      ],
    },
    {
      id: "ong_sopa",
      nome: t.evOngSopaName,
      emoji: "🍲",
      descricao: t.evOngSopaDesc,
      speaker: "Voluntária",
      speakerRole: "NGO Volunteer",
      portrait: "ngo",
      opcoes: [
        {
          texto: t.evOngSopaOpt1,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, fome: clampStat(s.stats.fome - 40), temperatura: clampStat(s.stats.temperatura + 15), estresse: clampStat(s.stats.estresse - 15) } };
            return { state: addLog(ns, t.evOngSopaLog1, "bom"), log: t.evOngSopaLog1 };
          },
        },
        {
          texto: t.evOngSopaOpt2,
          resolver: (s) => {
            const ns = addInventario({ ...s, stats: { ...s.stats, fome: clampStat(s.stats.fome - 30), estresse: clampStat(s.stats.estresse - 10) } }, "cobertor", 1);
            return { state: addLog(ns, t.evOngSopaLog2, "bom"), log: t.evOngSopaLog2 };
          },
        },
        {
          texto: t.evOngSopaOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 25), saude: clampStat(s.stats.saude + 5) } };
            return { state: addLog(ns, t.evOngSopaLog3, "bom"), log: t.evOngSopaLog3 };
          },
        },
      ],
    },
    {
      id: "manifestacao",
      nome: t.evManifestacaoName,
      emoji: "📢",
      descricao: t.evManifestacaoDesc,
      opcoes: [
        {
          texto: t.evManifestacaoOpt1,
          resolver: (s) => {
            const ganho = Math.floor(Math.random() * 20) + 5;
            const ns = ganharDinheiro(s, ganho);
            const ns2 = { ...ns, policialAlerta: ns.policialAlerta + 20 };
            return { state: addLog(ns2, `${t.evManifestacaoLog1} R${ganho}!`, "neutro"), log: `${t.evManifestacaoLog1} R${ganho}` };
          },
        },
        {
          texto: t.evManifestacaoOpt2,
          resolver: (s) => {
            const ns = addReciclaveis(s, { pet: 4, latas: 6, vidro: 2 });
            return { state: addLog(ns, t.evManifestacaoLog2, "bom"), log: t.evManifestacaoLog2 };
          },
        },
        {
          texto: t.evManifestacaoOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 5) } };
            return { state: addLog(ns, t.evManifestacaoLog3, "neutro"), log: t.evManifestacaoLog3 };
          },
        },
      ],
    },
    {
      id: "feira",
      nome: t.evFeiraName,
      emoji: "🎪",
      descricao: t.evFeiraDesc,
      opcoes: [
        {
          texto: t.evFeiraOpt1,
          resolver: (s) => {
            const ganho = Math.floor(Math.random() * 15) + 8;
            const ns = ganharDinheiro(s, ganho);
            return { state: addLog(ns, `${t.evFeiraLog1} R${ganho}!`, "bom"), log: `${t.evFeiraLog1} R${ganho}` };
          },
        },
        {
          texto: t.evFeiraOpt2,
          resolver: (s) => {
            const ns = addInventario(s, "banana", 3);
            const ns2 = { ...ns, stats: { ...ns.stats, fome: clampStat(ns.stats.fome - 10) } };
            return { state: addLog(ns2, t.evFeiraLog2, "bom"), log: t.evFeiraLog2 };
          },
        },
        {
          texto: t.evFeiraOpt3,
          resolver: (s) => {
            const ns = addReciclaveis(s, { pet: 6, latas: 4, vidro: 5 });
            return { state: addLog(ns, t.evFeiraLog3, "bom"), log: t.evFeiraLog3 };
          },
        },
      ],
    },
    {
      id: "show_rua",
      nome: t.evShowRuaName,
      emoji: "🎸",
      descricao: t.evShowRuaDesc,
      opcoes: [
        {
          texto: t.evShowRuaOpt1,
          resolver: (s) => {
            const ganho = Math.floor(Math.random() * 18) + 5;
            const ns = ganharDinheiro(s, ganho);
            const ns2 = { ...ns, stats: { ...ns.stats, estresse: clampStat(ns.stats.estresse - 10) } };
            return { state: addLog(ns2, `${t.evShowRuaLog1} R${ganho}!`, "bom"), log: `${t.evShowRuaLog1} R${ganho}` };
          },
        },
        {
          texto: t.evShowRuaOpt2,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 20), sono: clampStat(s.stats.sono - 5) } };
            return { state: addLog(ns, t.evShowRuaLog2, "bom"), log: t.evShowRuaLog2 };
          },
        },
      ],
    },
    {
      id: "lixo_extra",
      nome: t.evLixoExtraName,
      emoji: "🗑️",
      descricao: t.evLixoExtraDesc,
      opcoes: [
        {
          texto: t.evLixoExtraOpt1,
          resolver: (s) => {
            const ns = addReciclaveis(s, { pet: 8, latas: 10, vidro: 4 });
            return { state: addLog(ns, t.evLixoExtraLog1, "bom"), log: t.evLixoExtraLog1 };
          },
        },
        {
          texto: t.evLixoExtraOpt2,
          resolver: (s) => {
            const ns = addReciclaveis(s, { pet: 4, latas: 5, vidro: 2 });
            return { state: addLog(ns, t.evLixoExtraLog2, "bom"), log: t.evLixoExtraLog2 };
          },
        },
      ],
    },
    {
      id: "traficante_oferece",
      nome: t.evTraficanteName,
      emoji: "🚬",
      descricao: t.evTraficanteDesc,
      speaker: "Traficante",
      speakerRole: "Dealer",
      portrait: "dealer",
      opcoes: [
        {
          texto: t.evTraficanteOpt1,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 50), fome: clampStat(s.stats.fome - 30), saude: clampStat(s.stats.saude - 15), drogas: clampStat(s.stats.drogas + 30) } };
            return { state: addLog(ns, t.evTraficanteLog1, "ruim"), log: t.evTraficanteLog1 };
          },
        },
        {
          texto: t.evTraficanteOpt2,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 30), sono: clampStat(s.stats.sono - 15), drogas: clampStat(s.stats.drogas + 15), saude: clampStat(s.stats.saude - 3) } };
            return { state: addLog(ns, t.evTraficanteLog2, "neutro"), log: t.evTraficanteLog2 };
          },
        },
        {
          texto: t.evTraficanteOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 5) } };
            return { state: addLog(ns, t.evTraficanteLog3, "bom"), log: t.evTraficanteLog3 };
          },
        },
        {
          texto: t.evTraficanteOpt4,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 15) }, policialAlerta: s.policialAlerta + 10 };
            return { state: addLog(ns, t.evTraficanteLog4, "neutro"), log: t.evTraficanteLog4 };
          },
        },
      ],
    },
    {
      id: "viciado_oferece",
      nome: t.evViciadoName,
      emoji: "😵",
      descricao: t.evViciadoDesc,
      speaker: "Viciado",
      speakerRole: "Addict",
      portrait: "addict",
      opcoes: [
        {
          texto: t.evViciadoOpt1,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 45), fome: clampStat(s.stats.fome - 25), saude: clampStat(s.stats.saude - 12), drogas: clampStat(s.stats.drogas + 25) } };
            return { state: addLog(ns, t.evViciadoLog1, "ruim"), log: t.evViciadoLog1 };
          },
        },
        {
          texto: t.evViciadoOpt2,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 3) } };
            return { state: addLog(ns, t.evViciadoLog2, "bom"), log: t.evViciadoLog2 };
          },
        },
        {
          texto: t.evViciadoOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 10), saude: clampStat(s.stats.saude + 3) } };
            return { state: addLog(ns, t.evViciadoLog3, "bom"), log: t.evViciadoLog3 };
          },
        },
      ],
    },
    {
      id: "crise_abstinencia",
      nome: t.evCriseName,
      emoji: "😰",
      descricao: t.evCriseDesc,
      opcoes: [
        {
          texto: t.evCriseOpt1,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 20), saude: clampStat(s.stats.saude - 5), drogas: clampStat(s.stats.drogas - 10) } };
            return { state: addLog(ns, t.evCriseLog1, "bom"), log: t.evCriseLog1 };
          },
        },
        {
          texto: t.evCriseOpt2,
          resolver: (s) => {
            const ns = { ...s, emReabilitacao: true, diasReabilitacao: 0, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 15) } };
            return { state: addLog(ns, t.evCriseLog2, "bom"), log: t.evCriseLog2 };
          },
        },
        {
          texto: t.evCriseOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 40), saude: clampStat(s.stats.saude - 10), drogas: clampStat(s.stats.drogas + 20) } };
            return { state: addLog(ns, t.evCriseLog3, "ruim"), log: t.evCriseLog3 };
          },
        },
      ],
    },
    {
      id: "oportunidade_emprego",
      nome: t.evEmpregoName,
      emoji: "📋",
      descricao: t.evEmpregoDesc,
      speaker: "Gerente",
      speakerRole: "Bar Manager",
      portrait: "manager",
      opcoes: [
        {
          texto: t.evEmpregoOpt1,
          resolver: (s) => {
            if (s.documentos && s.stats.saude >= 50) {
              const ns = { ...s, emprego: true, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 20) } };
              return { state: addLog(ns, t.evEmpregoLog1, "bom"), log: t.evEmpregoLog1 };
            }
            const motivo = !s.documentos ? t.evEmpregoLog2a : t.evEmpregoLog2b;
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 15) } };
            return { state: addLog(ns, `${motivo}.`, "ruim"), log: motivo };
          },
        },
        {
          texto: t.evEmpregoOpt2,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 5) } };
            return { state: addLog(ns, t.evEmpregoLog3, "neutro"), log: t.evEmpregoLog3 };
          },
        },
      ],
    },
    {
      id: "policial_ronda",
      nome: t.evPolicialRondaName,
      emoji: "👮",
      descricao: t.evPolicialRondaDesc,
      speaker: "Policial",
      speakerRole: "Police Officer",
      portrait: "police",
      opcoes: [
        {
          texto: t.evPolicialRondaOpt1,
          resolver: (s) => {
            const ns = { ...s, policialAlerta: Math.max(0, s.policialAlerta - 20), stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 10) } };
            return { state: addLog(ns, t.evPolicialRondaLog1, "bom"), log: t.evPolicialRondaLog1 };
          },
        },
        {
          texto: t.evPolicialRondaOpt2,
          resolver: (s) => {
            const ns = { ...s, policialAlerta: Math.max(0, s.policialAlerta - 10) };
            return { state: addLog(ns, t.evPolicialRondaLog2, "neutro"), log: t.evPolicialRondaLog2 };
          },
        },
        {
          texto: t.evPolicialRondaOpt3,
          resolver: (s) => {
            const petPerda = Math.min(s.reciclaveis.pet, 3);
            const ns = { ...s, reciclaveis: { ...s.reciclaveis, pet: s.reciclaveis.pet - petPerda }, policialAlerta: 100, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 15) } };
            return { state: addLog(ns, t.evPolicialRondaLog3, "ruim"), log: t.evPolicialRondaLog3 };
          },
        },
      ],
    },
    {
      id: "bandido_ameaca",
      nome: t.evBandidoName,
      emoji: "🔫",
      descricao: t.evBandidoDesc,
      speaker: "Bandido",
      speakerRole: "Mugger",
      portrait: "mugger",
      opcoes: [
        {
          texto: t.evBandidoOpt1,
          resolver: (s) => {
            const perda = Math.min(s.stats.dinheiro, Math.floor(s.stats.dinheiro * 0.6));
            const ns = perderDinheiro(s, perda);
            const ns2 = { ...ns, stats: { ...ns.stats, estresse: clampStat(ns.stats.estresse + 20) } };
            return { state: addLog(ns2, t.evBandidoLog1, "neutro"), log: t.evBandidoLog1 };
          },
        },
        {
          texto: t.evBandidoOpt2,
          resolver: (s) => {
            const petPerda = Math.min(s.reciclaveis.pet, 5);
            const latasPerda = Math.min(s.reciclaveis.latas, 5);
            const ns = { ...s, reciclaveis: { ...s.reciclaveis, pet: s.reciclaveis.pet - petPerda, latas: s.reciclaveis.latas - latasPerda }, stats: { ...s.stats, sono: clampStat(s.stats.sono + 10), estresse: clampStat(s.stats.estresse + 15) } };
            return { state: addLog(ns, t.evBandidoLog2, "neutro"), log: t.evBandidoLog2 };
          },
        },
        {
          texto: t.evBandidoOpt3,
          resolver: (s) => {
            if (Math.random() > 0.4) {
              const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 25) } };
              return { state: addLog(ns, t.evBandidoLog3, "neutro"), log: t.evBandidoLog3 };
            }
            const perda = Math.min(s.stats.dinheiro, Math.floor(s.stats.dinheiro * 0.4));
            const ns = perderDinheiro(s, perda);
            const ns2 = { ...ns, stats: { ...ns.stats, saude: clampStat(ns.stats.saude - 10), estresse: clampStat(ns.stats.estresse + 30) } };
            return { state: addLog(ns2, t.evBandidoLog1, "ruim"), log: t.evBandidoLog1 };
          },
        },
      ],
    },
    {
      id: "ong_assistente",
      nome: t.evOngAssistenteName,
      emoji: "🤝",
      descricao: t.evOngAssistenteDesc,
      speaker: "Assistente",
      speakerRole: "Social Worker",
      portrait: "social_worker",
      opcoes: [
        {
          texto: t.evOngAssistenteOpt1,
          resolver: (s) => {
            if (!s.documentos) {
              const ns = { ...s, documentos: true, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 20) } };
              return { state: addLog(ns, t.evOngAssistenteLog1, "bom"), log: t.evOngAssistenteLog1 };
            }
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 10) } };
            return { state: addLog(ns, t.evOngAssistenteLog1, "bom"), log: t.evOngAssistenteLog1 };
          },
        },
        {
          texto: t.evOngAssistenteOpt2,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 15) } };
            return { state: addLog(ns, t.evOngAssistenteLog2, "bom"), log: t.evOngAssistenteLog2 };
          },
        },
        {
          texto: t.evOngAssistenteOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 5) } };
            return { state: addLog(ns, t.evOngAssistenteLog3, "neutro"), log: t.evOngAssistenteLog3 };
          },
        },
      ],
    },
    {
      id: "viciado_desesperado",
      nome: t.evViciadoDesesperadoName,
      emoji: "🥺",
      descricao: t.evViciadoDesesperadoDesc,
      speaker: "Viciado",
      speakerRole: "Desperate Addict",
      portrait: "desperate_addict",
      opcoes: [
        {
          texto: t.evViciadoDesesperadoOpt1,
          resolver: (s) => {
            const perda = Math.min(s.stats.dinheiro, 5);
            const ns = perderDinheiro(s, perda);
            const ns2 = { ...ns, stats: { ...ns.stats, estresse: clampStat(ns.stats.estresse - 15) } };
            return { state: addLog(ns2, t.evViciadoDesesperadoLog1, "bom"), log: t.evViciadoDesesperadoLog1 };
          },
        },
        {
          texto: t.evViciadoDesesperadoOpt2,
          resolver: (s) => {
            if (s.inventario.pao || s.inventario.banana || s.inventario.marmita) {
              const item = s.inventario.marmita ? "marmita" : s.inventario.banana ? "banana" : "pao";
              const ns = addInventario(s, item, -1);
              const ns2 = { ...ns, stats: { ...ns.stats, estresse: clampStat(ns.stats.estresse - 20) } };
              return { state: addLog(ns2, t.evViciadoDesesperadoLog2, "bom"), log: t.evViciadoDesesperadoLog2 };
            }
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 5) } };
            return { state: addLog(ns, t.evViciadoDesesperadoLog2, "neutro"), log: t.evViciadoDesesperadoLog2 };
          },
        },
        {
          texto: t.evViciadoDesesperadoOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse + 5) } };
            return { state: addLog(ns, t.evViciadoDesesperadoLog3, "neutro"), log: t.evViciadoDesesperadoLog3 };
          },
        },
      ],
    },
    {
      id: "moradora_solidaria",
      nome: t.evMoradoraSolidariaName,
      emoji: "🏠",
      descricao: t.evMoradoraSolidariaDesc,
      speaker: "Moradora",
      speakerRole: t.evMoradoraSolidariaSpeaker,
      portrait: "kind_resident",
      opcoes: [
        {
          texto: t.evMoradoraSolidariaOpt1,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, fome: clampStat(s.stats.fome - 35), temperatura: clampStat(s.stats.temperatura + 10), estresse: clampStat(s.stats.estresse - 15) } };
            return { state: addLog(ns, t.evMoradoraSolidariaLog1, "bom"), log: t.evMoradoraSolidariaLog1 };
          },
        },
        {
          texto: t.evMoradoraSolidariaOpt2,
          resolver: (s) => {
            if (!s.inventario.roupa) {
              const ns = addInventario(s, "roupa", 1);
              const ns2 = { ...ns, stats: { ...ns.stats, estresse: clampStat(ns.stats.estresse - 10) } };
              return { state: addLog(ns2, t.evMoradoraSolidariaLog2, "bom"), log: t.evMoradoraSolidariaLog2 };
            }
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 10) } };
            return { state: addLog(ns, t.evMoradoraSolidariaLog2, "bom"), log: t.evMoradoraSolidariaLog2 };
          },
        },
        {
          texto: t.evMoradoraSolidariaOpt3,
          resolver: (s) => {
            const ns = { ...s, stats: { ...s.stats, estresse: clampStat(s.stats.estresse - 25), saude: clampStat(s.stats.saude + 5) } };
            return { state: addLog(ns, t.evMoradoraSolidariaLog3, "bom"), log: t.evMoradoraSolidariaLog3 };
          },
        },
      ],
    },
  ];
}

