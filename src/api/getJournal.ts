import { journalData } from "../fakeData/journalData";
import type { JournalPost } from "../types/journal";

type JournalResponse = {
  data: JournalPost[];
  allItemsLength: number;
};

export function getJournal(amount?: number): Promise<JournalResponse> {
  return new Promise((resolve, reject) => {
    const journal =
      amount !== undefined ? journalData.slice(0, amount) : journalData;
    setTimeout(() => {
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load journal data"));
        return;
      }

      resolve({ data: [...journal], allItemsLength: journalData.length });
    }, 2000);
  });
}
