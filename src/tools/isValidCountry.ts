export const validCountries = [
  { name: "USA", value: "usa" },
  { name: "England", value: "england" },
  { name: "France", value: "france" },
];
export function isValidCountry(name: string) {
  const values = validCountries.map((item) => item.value);
  return values.includes(name);
}
