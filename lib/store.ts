import type { TarotCard } from "./tarot";

export type SpreadType = "one" | "ppf";

export type DrawnCard = {
  card: TarotCard;
  reversed: boolean;
  position: string;
};

export type Reading = {
  id: string;
  spread: SpreadType;
  createdAt: number;
  windowDays: number;
  cards: DrawnCard[];
};

const g = globalThis as any;
g.__READINGS__ = g.__READINGS__ || new Map<string, Reading>();

export const READINGS: Map<string, Reading> = g.__READINGS__;