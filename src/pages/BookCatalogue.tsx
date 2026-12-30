
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

import type { Book } from "../types/Book";
import type { Loan } from "../types/Loan";

import { getBooks } from "../services/bookService";
import { getLoans } from "../services/loanService";

import useBookStore from "../store/bookStore";
import useLoanStore from "../store/loanStore";

import BookCard from "../components/books/BookCard";

function BookCatalogue() {
  // Get book information and functions from Zustand
  const books = useBookStore((state) => state.books);
  const hasLoaded = useBookStore((state) => state.hasLoaded);
  const setBooks = useBookStore((state) => state.setBooks);
  const updateBook = useBookStore((state) => state.updateBook);

  // Get loan information and functions from Zustand
  const loans = useLoanStore((state) => state.loans);
  const loansLoaded = useLoanStore((state) => state.hasLoaded);
  const setLoans = useLoanStore((state) => state.setLoans);
  const addLoan = useLoanStore((state) => state.addLoan);

  // Search and category filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Loading and error states
  const [loading, setLoading] = useState(!hasLoaded);
  const [error, setError] = useState("");
  const [loanError, setLoanError] = useState("");

  // Success and error notification
  const [message, setMessage] = useState("");

  // Temporary member ID
  const memberId = "M001";

  // Load books from JSON
  useEffect(() => {
    if (hasLoaded) return;

    async function loadBooks() {
      try {
        setLoading(true);

        const data = await getBooks();

        setBooks(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, [hasLoaded, setBooks]);

  // Load loan records from JSON
  useEffect(() => {
    if (loansLoaded) return;

    async function loadLoans() {
      try {
        const data = await getLoans();
        setLoans(data);
      } catch (err) {
        setLoanError(
          err instanceof Error
            ? err.message
            : "Failed to load loan records"
        );
      }
    }

    loadLoans();
  }, [loansLoaded, setLoans]);

  // Get all available categories
  const categories = [
    "All",
    ...new Set(books.map((book) => book.category)),
  ];

  // Search and filter books
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Borrow a book
  function handleBorrowBook(book: Book) {
    if (!loansLoaded) {
      setMessage("Please wait until loan records finish loading.");
      return;
    }

    if (book.availableCopies <= 0) {
      setMessage("Sorry, this book is currently unavailable.");
      return;
    }

    const alreadyBorrowed = loans.some(
      (loan) =>
        loan.bookId === book.id &&
        loan.memberId === memberId &&
        loan.status === "Borrowed"
    );

    if (alreadyBorrowed) {
      setMessage("You have already borrowed this book.");
      return;
    }

    // Get today's date
    const borrowDate = new Date();

    // Calculate due date (14 days later)
    const dueDate = new Date(borrowDate);
    dueDate.setDate(dueDate.getDate() + 14);

    // Create new loan record
    const newLoan: Loan = {
      id: Date.now(),
      bookId: book.id,
      memberId: memberId,
      borrowDate: borrowDate.toISOString().split("T")[0],
      dueDate: dueDate.toISOString().split("T")[0],
      status: "Borrowed",
    };

    // Add loan to Zustand
    addLoan(newLoan);

    // Reduce available copies
    updateBook({
      ...book,
      availableCopies: book.availableCopies - 1,
    });

    setMessage(
      `"${book.title}" was borrowed successfully. Return it by ${dueDate.toLocaleDateString()}.`
    );
  }

  return (
    <div className="catalogue-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Book Catalogue</h1>
          <p>Explore the books available in our library.</p>
        </div>
      </div>

      {/* Success and error messages */}
      {message && (
        <div
          className="catalogue-notice"
          role="status"
          aria-live="polite"
        >
          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss notification"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Search and category filter */}
      <div
        className="catalogue-controls"
        role="search"
        aria-label="Search and filter books"
      >
        <div className="catalogue-search">
          <Search size={20} aria-hidden="true" />

          <label className="sr-only" htmlFor="book-search">
            Search books by title or author
          </label>

          <input
            id="book-search"
            type="search"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />
        </div>

        <div>
          <label className="sr-only" htmlFor="category-filter">
            Filter books by category
          </label>

          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Number of displayed books */}
      <div className="catalogue-results">
        <p role="status" aria-live="polite" aria-atomic="true">
          Showing {filteredBooks.length} of {books.length} books
        </p>
      </div>

      {/* Display books */}
      {loading ? (
        <p
          className="catalogue-message"
          role="status"
          aria-live="polite"
        >
          Loading books...
        </p>
      ) : error ? (
        <div className="catalogue-error" role="alert">
          {error}
        </div>
      ) : filteredBooks.length === 0 ? (
        <p className="catalogue-message" role="status">
          No books found. Try another search.
        </p>
      ) : (
        <div className="books-grid" aria-label="Available books">

          {filteredBooks.map((book) => (
            <div className="book-item" key={book.id}>

              <BookCard book={book} />

              {/* Borrow Book button */}
              <div className="book-actions">
                <button
                  type="button"
                  className="borrow-btn"
                  disabled={
                    book.availableCopies === 0 ||
                    !loansLoaded ||
                    !!loanError
                  }
                  onClick={() => handleBorrowBook(book)}
                  aria-label={
                    book.availableCopies > 0
                      ? `Borrow ${book.title}`
                      : `${book.title} is unavailable`
                  }
                >
                  {book.availableCopies > 0
                    ? "Borrow Book"
                    : "Unavailable"}
                </button>
              </div>

            </div>
          ))}

        </div>
      )}

      {/* Loan loading error */}
      {loanError && (
        <div className="catalogue-error" role="alert">
          {loanError}
        </div>
      )}

    </div>
  );
}

export default BookCatalogue;
