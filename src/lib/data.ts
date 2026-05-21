// Re-export from the full course data
export { modules } from "../data/modules";
import { modules } from "../data/modules";

export const TOTAL_MODULES = modules.length;

export function getModule(id: number) {
  return modules.find((m) => m.id === id) ?? null;
}
