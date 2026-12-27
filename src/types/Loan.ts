
export interface Loan {
  id: number;
  bookId: number;
  memberId: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: "Borrowed" | "Returned";
}
