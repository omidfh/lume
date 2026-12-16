import { journalData } from "../fakeData/journalData";
import type { JournalPost } from "../types/journal";

type JournalResponse = {
  data: JournalPost[];
  allItemsLength: number;
};

export function getJournal(amount?: number): Promise<JournalResponse> {
  return new Promise((resolve, reject) => {
    const products = amount ? journalData.slice(0, amount - 1) : journalData;
    setTimeout(() => {
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load journal data"));
        return;
      }

      resolve({ data: [...products], allItemsLength: journalData.length });
    }, 2000);
  });
}
