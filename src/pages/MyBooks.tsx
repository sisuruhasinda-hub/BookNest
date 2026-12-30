
import { useEffect, useState } from "react";

import type { Book } from "../types/Book";
import type { Loan } from "../types/Loan";

import { getBooks } from "../services/bookService";
import { getLoans } from "../services/loanService";

import useBookStore from "../store/bookStore";
import useLoanStore from "../store/loanStore";

function MyBooks() {
  const books = useBookStore((state) => state.books);
  const booksLoaded = useBookStore((state) => state.hasLoaded);
  const setBooks = useBookStore((state) => state.setBooks);
  const updateBook = useBookStore((state) => state.updateBook);

  const loans = useLoanStore((state) => state.loans);
  const loansLoaded = useLoanStore((state) => state.hasLoaded);
  const setLoans = useLoanStore((state) => state.setLoans);
  const updateLoan = useLoanStore((state) => state.updateLoan);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const memberId = "M001";

  // Load books and loan records
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);

        const tasks: Promise<void>[] = [];

        if (!booksLoaded) {
          tasks.push(
            getBooks().then((data) => {
              setBooks(data);
            })
          );
        }

        if (!loansLoaded) {
          tasks.push(
            getLoans().then((data) => {
              setLoans(data);
            })
          );
        }

        await Promise.all(tasks);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load records"
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [booksLoaded, loansLoaded, setBooks, setLoans]);

  // Get loans belonging to the current member
  const myLoans = loans.filter(
    (loan) => loan.memberId === memberId
  );

  const activeLoans = myLoans.filter(
    (loan) => loan.status === "Borrowed"
  );

  const returnedLoans = myLoans.filter(
    (loan) => loan.status === "Returned"
  );

  // Find a book using its ID
  function findBook(bookId: number): Book | undefined {
    return books.find((book) => book.id === bookId);
  }

  // Return a borrowed book
  function handleReturnBook(loan: Loan) {
    const confirmed = window.confirm(
      "Are you sure you want to return this book?"
    );

    if (!confirmed) return;

    const book = findBook(loan.bookId);

    if (!book) {
      setMessage("The book record could not be found.");
      return;
    }

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const returnDate = `${year}-${month}-${day}`;

    updateLoan({
      ...loan,
      status: "Returned",
      returnDate,
    });

    updateBook({
      ...book,
      availableCopies: Math.min(
        book.totalCopies,
        book.availableCopies + 1
      ),
    });

    setMessage(`"${book.title}" returned successfully.`);
  }

  // Check whether a book is overdue
  function getStatus(dueDate: string) {
    const today = new Date();
    const due = new Date(`${dueDate}T00:00:00`);

    today.setHours(0, 0, 0, 0);

    return due < today ? "Overdue" : "On time";
  }

  return (
    <div className="my-books-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>My Books</h1>
          <p>Manage your borrowed and returned books.</p>
        </div>
      </div>

      {/* Return notifications */}
      {message && (
        <div
          className="catalogue-notice"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss notification"
          >
            <span aria-hidden="true"></span>
          </button>
        </div>
      )}

      {/* Loading and error states */}
      {loading ? (
        <p
          className="catalogue-message"
          role="status"
          aria-live="polite"
        >
          Loading your books...
        </p>
      ) : error ? (
        <div className="catalogue-error" role="alert">
          {error}
        </div>
      ) : (
        <>
          {/* Loan summary */}
          <div className="loan-summary" aria-label="Book loan summary">
            <div className="loan-summary-card">
              <p>Currently Borrowed</p>
              <h2>{activeLoans.length}</h2>
            </div>

            <div className="loan-summary-card">
              <p>Returned Books</p>
              <h2>{returnedLoans.length}</h2>
            </div>
          </div>

          {/* Currently borrowed books */}
          <section
            className="loan-section"
            aria-labelledby="borrowed-heading"
          >
            <h2 id="borrowed-heading">
              Currently Borrowed Books
            </h2>

            {activeLoans.length === 0 ? (
              <p className="catalogue-message" role="status">
                You have no currently borrowed books.
              </p>
            ) : (
              <div className="loan-list">
                {activeLoans.map((loan) => {
                  const book = findBook(loan.bookId);
                  const status = getStatus(loan.dueDate);

                  return (
                    <article
                      className="loan-card"
                      key={loan.id}
                      aria-labelledby={`active-book-${loan.id}`}
                    >
                      <div className="loan-book-info">
                        <h3 id={`active-book-${loan.id}`}>
                          {book?.title ?? "Book not found"}
                        </h3>

                        <p>
                          Author: {book?.author ?? "Unknown"}
                        </p>

                        <p>Borrowed: {loan.borrowDate}</p>

                        <p>Due date: {loan.dueDate}</p>

                        <span
                          className={`loan-status ${
                            status === "Overdue"
                              ? "overdue"
                              : "on-time"
                          }`}
                          role="status"
                          aria-label={`Loan status: ${status}`}
                        >
                          {status}
                        </span>
                      </div>

                      <button
                        type="button"
                        className="return-btn"
                        disabled={!book}
                        onClick={() => handleReturnBook(loan)}
                        aria-label={`Return ${book?.title ?? "book"}`}
                      >
                        Return Book
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Returned books */}
          <section
            className="loan-section"
            aria-labelledby="returned-heading"
          >
            <h2 id="returned-heading">
              Returned Books
            </h2>

            {returnedLoans.length === 0 ? (
              <p className="catalogue-message" role="status">
                No returned books yet.
              </p>
            ) : (
              <div className="loan-list">
                {returnedLoans.map((loan) => {
                  const book = findBook(loan.bookId);

                  return (
                    <article
                      className="loan-card"
                      key={loan.id}
                      aria-labelledby={`returned-book-${loan.id}`}
                    >
                      <div className="loan-book-info">
                        <h3 id={`returned-book-${loan.id}`}>
                          {book?.title ?? "Book not found"}
                        </h3>

                        <p>
                          Author: {book?.author ?? "Unknown"}
                        </p>

                        <p>Borrowed: {loan.borrowDate}</p>

                        <p>
                          Returned: {loan.returnDate ?? "Not recorded"}
                        </p>
                      </div>

                      <span
                        className="loan-status returned"
                        role="status"
                        aria-label="Loan status: Returned"
                      >
                        Returned
                      </span>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default MyBooks;
