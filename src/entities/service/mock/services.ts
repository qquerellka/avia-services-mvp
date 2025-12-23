import type { Service } from "../model/types";

export const servicesMock: Service[] = [
  { id: "seat", name: "Выбор места", priceCents: 1299 },
  { id: "baggage", name: "Доп. багаж 10 кг", priceCents: 2499 },
  { id: "meal", name: "Питание на борту", priceCents: 999 },
  { id: "priority", name: "Priority boarding", priceCents: 1799 },
  { id: "insurance", name: "Страховка поездки", priceCents: 2199 },
  { id: "lounge", name: "Доступ в бизнес-зал", priceCents: 3499 },
];
