
import type { Workload } from "@/lib/types";

const STORAGE_KEY = "llm-cost-optimizer-workloads";

export function saveWorkloads(
  workloads: Workload[]
): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(workloads)
    );
  } catch (error) {
    console.error("Unable to save workloads:", error);
  }
}

export function loadWorkloads(): Workload[] {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      return [];
    }

    const parsedData = JSON.parse(storedData);

    const result = workloadsStorageSchema.safeParse(parsedData);

    if (!result.success) {
      return [];
    }

    return result.data;
  } catch (error) {
    console.error("Unable to load workloads:", error);
    return [];
  }
}

import { workloadsSchema as workloadsStorageSchema } from "./workload-schema";

export function clearWorkloads(): void {
  localStorage.removeItem(STORAGE_KEY);
}
