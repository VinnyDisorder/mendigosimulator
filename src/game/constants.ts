import type { ItemDef, Neighborhood, Npc, Clima } from "./types";

export const MAX_STAT = 100;
export const DIA_HORA_INICIO = 6;
export const HORA_POR_ACAO = 1.5;
export const DIA_TOTAL_HORAS = 24;

export const CLIMAS: Clima[] = ["ensolarado", "nublado", "chuva", "calor", "frio", "neve"];

export const CLIMA_INFO: Record<Clima, { emoji: string; nome: string; modTemp: number }> = {
  ensolarado: { emoji: "☀️", nome: "Ensolarado", modTemp: 5 },
  nublado: { emoji: "☁️", nome: "Nublado", modTemp: -2 },
  chuva: { emoji: "🌧️", nome: "Chuva", modTemp: -8 },
  calor: { emoji: "🔥", nome: "Calor extremo", modTemp: 12 },
  frio: { emoji: "🥶", nome: "Frio", modTemp: -12 },
  neve: { emoji: "❄️", nome: "Neve", modTemp: -20 },
};

export const BAIRROS: Record<string, Neighborhood> = {
  centro: {
    id: "centro",
    nome: "Centro",
    emoji: "🏙️",
    descricao: "Muita polícia e movimento, mas onde mais se ganha dinheiro pedindo.",
    policia: 0.35,
    movimento: 0.9,
    reciclavel: 0.5,
    dinheiro: 1.0,
    sono: 0.3,
    furto: 0.25,
    cor: "#3b82f6",
  },
  rodoviaria: {
    id: "rodoviaria",
    nome: "Terminal Rodoviário",
    emoji: "🚌",
    descricao: "Muitas pessoas, muito lixo reciclável. Bom para coletar.",
    policia: 0.2,
    movimento: 0.8,
    reciclavel: 0.95,
    dinheiro: 0.7,
    sono: 0.2,
    furto: 0.35,
    cor: "#f59e0b",
  },
  parque: {
    id: "parque",
    nome: "Parque",
    emoji: "🌳",
    descricao: "Calmo e seguro para dormir, mas pouco dinheiro e poucas garrafas.",
    policia: 0.1,
    movimento: 0.4,
    reciclavel: 0.4,
    dinheiro: 0.4,
    sono: 0.85,
    furto: 0.1,
    cor: "#22c55e",
  },
  residencial: {
    id: "residencial",
    nome: "Bairro Residencial",
    emoji: "🏠",
    descricao: "Poucas garrafas, mas moradores às vezes dão comida.",
    policia: 0.15,
    movimento: 0.3,
    reciclavel: 0.3,
    dinheiro: 0.5,
    sono: 0.5,
    furto: 0.15,
    cor: "#a855f7",
  },
  comercial: {
    id: "comercial",
    nome: "Zona Comercial",
    emoji: "🏬",
    descricao: "Muito lixo reciclável, mas segurança privada e risco de expulsão.",
    policia: 0.3,
    movimento: 0.7,
    reciclavel: 0.85,
    dinheiro: 0.6,
    sono: 0.15,
    furto: 0.3,
    cor: "#ef4444",
  },
};

export const NPCS: Npc[] = [
  { tipo: "solidario", nome: "Pessoa solidária", emoji: "😊" },
  { tipo: "indiferente", nome: "Pessoa indiferente", emoji: "😐" },
  { tipo: "hostil", nome: "Pessoa hostil", emoji: "😡" },
  { tipo: "policial", nome: "Policial", emoji: "👮" },
  { tipo: "catador", nome: "Catador concorrente", emoji: "🚮" },
  { tipo: "comerciante", nome: "Comerciante", emoji: "🍔" },
];

export const ITENS: Record<string, ItemDef> = {
  pao: {
    id: "pao",
    nome: "Pão",
    tipo: "comida",
    preco: 3,
    emoji: "🍞",
    descricao: "Reduz a fome um pouco.",
    efeitos: { fome: -20 },
    descartavel: true,
  },
  marmita: {
    id: "marmita",
    nome: "Marmita",
    tipo: "comida",
    preco: 12,
    emoji: "🍱",
    descricao: "Reduz a fome bastante e recupera um pouco de saúde.",
    efeitos: { fome: -50, saude: 8 },
    descartavel: true,
  },
  banana: {
    id: "banana",
    nome: "Banana",
    tipo: "comida",
    preco: 2,
    emoji: "🍌",
    descricao: "Barata, mata um pouco da fome.",
    efeitos: { fome: -12 },
    descartavel: true,
  },
  agua: {
    id: "agua",
    nome: "Garrafa de água",
    tipo: "bebida",
    preco: 4,
    emoji: "💧",
    descricao: "Hidrata e reduz o estresse.",
    efeitos: { fome: -5, estresse: -8 },
    descartavel: true,
  },
  cerveja: {
    id: "cerveja",
    nome: "Cerveja",
    tipo: "bebida",
    preco: 8,
    emoji: "🍺",
    descricao: "Reduz estresse, mas aumenta a dependência alcoólica.",
    efeitos: { estresse: -25, alcool: 18, sono: 8 },
    descartavel: true,
  },
  cachaca: {
    id: "cachaca",
    nome: "Cachaça",
    tipo: "bebida",
    preco: 15,
    emoji: "🍶",
    descricao: "Reduz muito o estresse, mas aumenta bastante a dependência.",
    efeitos: { estresse: -40, alcool: 35, sono: 15 },
    descartavel: true,
  },
  cigarro: {
    id: "cigarro",
    nome: "Maço de cigarro",
    tipo: "cigarro",
    preco: 10,
    emoji: "🚬",
    descricao: "Reduz o estresse rapidamente, mas faz mal à saúde.",
    efeitos: { estresse: -22, saude: -5 },
    descartavel: true,
  },
  remedio: {
    id: "remedio",
    nome: "Remédio",
    tipo: "remedio",
    preco: 18,
    emoji: "💊",
    descricao: "Recupera saúde, mas não resolve a causa.",
    efeitos: { saude: 25, estresse: -5 },
    descartavel: true,
  },
  cafe: {
    id: "cafe",
    nome: "Café",
    tipo: "bebida",
    preco: 5,
    emoji: "☕",
    descricao: "Acorde e reduza o sono.",
    efeitos: { sono: -20, estresse: -5 },
    descartavel: true,
  },
  roupa: {
    id: "roupa",
    nome: "Roupas quentes",
    tipo: "roupa",
    preco: 35,
    emoji: "🧥",
    descricao: "Proteção contra o frio. Dura vários dias.",
    efeitos: { temperatura: 25 },
  },
  cobertor: {
    id: "cobertor",
    nome: "Cobertor",
    tipo: "cobertor",
    preco: 25,
    emoji: "🛏️",
    descricao: "Essencial para dormir no frio sem perder vida.",
    efeitos: { temperatura: 20 },
  },
  mochila: {
    id: "mochila",
    nome: "Mochila",
    tipo: "mochila",
    preco: 40,
    emoji: "🎒",
    descricao: "Aumenta sua capacidade de carga.",
  },
  carrinho: {
    id: "carrinho",
    nome: "Carrinho de coleta",
    tipo: "mochila",
    preco: 90,
    emoji: "🛒",
    descricao: "Capacidade muito maior. Coleta mais rápida.",
  },
  bicicleta: {
    id: "bicicleta",
    nome: "Bicicleta",
    tipo: "mochila",
    preco: 150,
    emoji: "🚲",
    descricao: "Muda de bairro mais rápido e coleta mais.",
  },
  documento: {
    id: "documento",
    nome: "Documentos",
    tipo: "remedio",
    preco: 50,
    emoji: "📄",
    descricao: "Segunda via dos documentos. Necessário para conseguir emprego formal.",
  },
  crack: {
    id: "crack",
    nome: "Pedra de crack",
    tipo: "bebida",
    preco: 5,
    emoji: "🪨",
    descricao: "Reduz estresse e fome, mas vicia rápido e destrói a saúde.",
    efeitos: { estresse: -50, fome: -30, saude: -15, drogas: 30 },
    descartavel: true,
  },
  maconha: {
    id: "maconha",
    nome: "Maconha",
    tipo: "bebida",
    preco: 10,
    emoji: "🌿",
    descricao: "Reduz estresse e sono, mas aumenta a dependência.",
    efeitos: { estresse: -30, sono: -15, drogas: 15, saude: -3 },
    descartavel: true,
  },
};

export const CUSTO_DOCUMENTOS = 50;
export const CUSTO_APARTAMENTO = 300;
export const SALARIO_DIARIO = 45;
export const DIAS_REABILITACAO = 5;

export const CAPACIDADE_BASE = 20;
export const CAPACIDADE_MOCHILA = 40;
export const CAPACIDADE_CARRINHO = 80;
export const CAPACIDADE_BICICLETA = 120;

export const RECICLAGEM_TAXAS = {
  pet: 0.8,
  latas: 1.5,
  vidro: 1.2,
};
