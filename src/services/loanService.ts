

import type { Loan } from "../types/Loan";

export async function getLoans(): Promise<Loan[]> {
  const response = await fetch(
    `${import.meta.env.BASE_URL}data/loans.json`
  );

  if (!response.ok) {
    throw new Error("Failed to load loan records");
  }

  const loans: Loan[] = await response.json();

  return loans;
}

