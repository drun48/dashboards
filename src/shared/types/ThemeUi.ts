import type { ClassValue } from "tailwind-variants";

export type ThemeUI<T extends (...args: never[]) => Record<string, unknown>> =
  Partial<Record<keyof ReturnType<T>, ClassValue>>;
