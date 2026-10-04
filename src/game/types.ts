export type NeedKey =
  | "saude"
  | "fome"
  | "temperatura"
  | "sono"
  | "alcool"
  | "estresse"
  | "drogas";

export type StatKey = NeedKey | "dinheiro" | "drogas";

export interface Stats {
  saude: number;
  fome: number;
  temperatura: number;
  sono: number;
  alcool: number;
  estresse: number;
  dinheiro: number;
  drogas: number;
}

export type ItemType =
  | "comida"
  | "bebida"
  | "cigarro"
  | "remedio"
  | "roupa"
  | "cobertor"
  | "mochila"
  | "reciclavel";

export interface ItemDef {
  id: string;
  nome: string;
  tipo: ItemType;
  preco: number;
  emoji: string;
  descricao: string;
  efeitos?: Partial<Stats>;
  descartavel?: boolean;
}

export interface Reciclavel {
  pet: number;
  latas: number;
  vidro: number;
}

export type NeighborhoodId =
  | "centro"
  | "rodoviaria"
  | "parque"
  | "residencial"
  | "comercial";

export interface Neighborhood {
  id: NeighborhoodId;
  nome: string;
  emoji: string;
  descricao: string;
  policia: number;
  movimento: number;
  reciclavel: number;
  dinheiro: number;
  sono: number;
  furto: number;
  cor: string;
}

export type NpcTipo = "solidario" | "indiferente" | "hostil" | "policial" | "catador" | "comerciante";

export interface Npc {
  tipo: NpcTipo;
  nome: string;
  emoji: string;
}

export interface InventoryItem {
  itemId: string;
  quantidade: number;
}

export interface GameState {
  dia: number;
  hora: number;
  clima: Clima;
  bairro: NeighborhoodId;
  stats: Stats;
  reciclaveis: Reciclavel;
  inventario: Record<string, number>;
  capacidade: number;
  mensagem: string;
  eventoAtivo: GameEvent | null;
  eventosHoje: number;
  policialAlerta: number;
  vivo: boolean;
  venceu: boolean;
  diasSobrevividos: number;
  conquistas: string[];
  ultimasAcoes: LogEntry[];
  documentos: boolean;
  emprego: boolean;
  apartamento: boolean;
  drogas: number;
  emReabilitacao: boolean;
  diasReabilitacao: number;
  diasLimpo: number;
}

export type Clima = "ensolarado" | "nublado" | "chuva" | "calor" | "frio" | "neve";

export interface GameEvent {
  id: string;
  nome: string;
  emoji: string;
  descricao: string;
  opcoes: EventOpcao[];
  speaker?: string;
  speakerRole?: string;
  portrait?: string;
}

export interface EventOpcao {
  texto: string;
  resolver: (s: GameState) => { state: GameState; log: string };
}

export interface LogEntry {
  id: number;
  texto: string;
  tipo: "bom" | "ruim" | "neutro" | "info";
  dia: number;
  hora: number;
}
