export function parsePrice(amount: string | null): number | undefined {
  if (amount === null || amount === "") return undefined;
  const price = Number(amount);
  return Number.isNaN(price) ? undefined : price;
}
