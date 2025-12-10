export type Barra = {
  id: string;
  etiqueta?: string;
  tension?: string;
};

export type Elemento =
  | { tipo: "interruptor"; id: string; desde: string; hacia: string; estado?: "abierto" | "cerrado" | "falla"; valor?: string; tension?: string }
  | { tipo: "seccionador"; id: string; desde: string; hacia: string; estado?: "abierto" | "cerrado" | "falla"; valor?: string; tension?: string }
  | { tipo: "transformador"; id: string; desde: string; hacia: string; nivelHacia?: string; potencia?: string; valor?: string; tension?: string }
  | { tipo: "linea"; id: string; desde: string; hacia: string; longitud?: string; valor?: string; tension?: string; codigoSADI?: string }
  | { tipo: "carga"; id: string; desde: string; potencia?: string; valor?: string; tension?: string }
  | { tipo: "generador"; id: string; desde: string; potencia?: string; tipoGen?: string; valor?: string; tension?: string };

// Mantener tipos en inglés para uso interno
export type Bus = Barra;
export type Element = Elemento;

export type UnifilarConfig = {
  titulo?: string;
  subestacion?: string;
  nivelTension?: string;
  barras: Barra[];
  elementos: Elemento[];
};

export type Position = {
  x: number;
  y: number;
};

export type Layout = {
  buses: Record<string, Position>;
  elements: Record<string, Position & { width?: number; height?: number }>;
  connections: Array<{ from: string; to: string; path: string }>;
  bounds: { width: number; height: number };
};

