import { z } from "zod";
import { UnifilarConfig } from "../types";

const barraSchema = z.object({
  id: z.string().min(1),
  etiqueta: z.string().optional(),
  tension: z.string().optional(),
});

const elementoSchema = z.discriminatedUnion("tipo", [
  z.object({
    tipo: z.literal("interruptor"),
    id: z.string().min(1),
    desde: z.string().min(1),
    hacia: z.string().min(1),
    estado: z.enum(["abierto", "cerrado", "falla"]).optional(),
    valor: z.string().optional(),
    tension: z.string().optional(),
  }),
  z.object({
    tipo: z.literal("seccionador"),
    id: z.string().min(1),
    desde: z.string().min(1),
    hacia: z.string().min(1),
    estado: z.enum(["abierto", "cerrado", "falla"]).optional(),
    valor: z.string().optional(),
    tension: z.string().optional(),
  }),
  z.object({
    tipo: z.literal("transformador"),
    id: z.string().min(1),
    desde: z.string().min(1),
    hacia: z.string().min(1),
    nivelHacia: z.string().optional(),
    potencia: z.string().optional(),
    valor: z.string().optional(),
    tension: z.string().optional(),
  }),
  z.object({
    tipo: z.literal("linea"),
    id: z.string().min(1),
    desde: z.string().min(1),
    hacia: z.string().min(1),
    longitud: z.string().optional(),
    valor: z.string().optional(),
    tension: z.string().optional(),
    codigoSADI: z.string().optional(),
  }),
  z.object({
    tipo: z.literal("carga"),
    id: z.string().min(1),
    desde: z.string().min(1),
    potencia: z.string().optional(),
    valor: z.string().optional(),
    tension: z.string().optional(),
  }),
  z.object({
    tipo: z.literal("generador"),
    id: z.string().min(1),
    desde: z.string().min(1),
    potencia: z.string().optional(),
    tipoGen: z.string().optional(),
    valor: z.string().optional(),
    tension: z.string().optional(),
  }),
]);

export const unifilarConfigSchema = z.object({
  titulo: z.string().optional(),
  subestacion: z.string().optional(),
  nivelTension: z.string().optional(),
  barras: z.array(barraSchema).min(1),
  elementos: z.array(elementoSchema).min(0),
});

export function validateConfig(config: unknown): UnifilarConfig {
  return unifilarConfigSchema.parse(config);
}

