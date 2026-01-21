//classMerge é um “organizador inteligente” de classes Tailwind:
// clsx → monta as classes
// twMerge → resolve conflitos

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function classMerge(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
