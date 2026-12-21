import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatMad(value: number): string {
  return `${value.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} DH`;
}
