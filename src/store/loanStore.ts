
import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Loan } from "../types/Loan";

interface LoanStore {
  loans: Loan[];
  hasLoaded: boolean;

  setLoans: (loans: Loan[]) => void;
  addLoan: (loan: Loan) => void;
  updateLoan: (updatedLoan: Loan) => void;
}

const useLoanStore = create<LoanStore>()(
  persist(
    (set) => ({
      loans: [],
      hasLoaded: false,

      setLoans: (loans) =>
        set({
          loans,
          hasLoaded: true,
        }),

      addLoan: (loan) =>
        set((state) => ({
          loans: [...state.loans, loan],
        })),

      updateLoan: (updatedLoan) =>
        set((state) => ({
          loans: state.loans.map((loan) =>
            loan.id === updatedLoan.id ? updatedLoan : loan
          ),
        })),
    }),
    {
      name: "booknest-loans",
    }
  )
);

export default useLoanStore;
