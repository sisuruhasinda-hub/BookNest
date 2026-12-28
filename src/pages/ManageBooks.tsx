
import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import type { Book } from "../types/Book";

import { getBooks } from "../services/bookService";

import useBookStore from "../store/bookStore";
import useLoanStore from "../store/loanStore";

import BookCard from "../components/books/BookCard";
import BookForm from "../components/books/BookForm";

function ManageBooks() {
  // Book store
  const books = useBookStore((state) => state.books);
  const hasLoaded = useBookStore((state) => state.hasLoaded);
  const setBooks = useBookStore((state) => state.setBooks);
  const addBook = useBookStore((state) => state.addBook);
  const updateBook = useBookStore((state) => state.updateBook);
  const deleteBook = useBookStore((state) => state.deleteBook);

  // Loan store
  const loans = useLoanStore((state) => state.loans);

  // Local state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [loading, setLoading] = useState(!hasLoaded);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | undefined>();

  // Load books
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
            : "Failed to load books"
        );
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, [hasLoaded, setBooks]);

  // Search and category filtering
  const categories = [
    "All",
    ...new Set(books.map((book) => book.category)),
  ];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Add or edit a book
  function handleSaveBook(book: Book) {
    if (editingBook) {
      updateBook(book);
      setMessage("Book updated successfully.");
    } else {
      addBook(book);
      setMessage("Book added successfully.");
    }

    setShowForm(false);
    setEditingBook(undefined);
  }

  // Delete a book
  function handleDeleteBook(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmed) return;

    // Prevent deleting books with active loans
    const hasActiveLoan = loans.some(
      (loan) =>
        loan.bookId === id &&
        loan.status === "Borrowed"
    );

    if (hasActiveLoan) {
      setMessage(
        "This book cannot be deleted while it has active loans."
      );
      return;
    }

    deleteBook(id);
    setMessage("Book deleted successfully.");
  }

  return (
    <div className="catalogue-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Manage Books</h1>
          <p>Add, edit and manage your library collection.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setEditingBook(undefined);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add New Book
        </button>
      </div>

      {/* Notification message */}
      {message && (
        <div className="catalogue-notice" role="status">
          <span>{message}</span>

          <button
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Search and category filter */}
      <div className="catalogue-controls">

        <div className="catalogue-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

      </div>

      {/* Book count */}
      <div className="catalogue-results">
        <p>
          Showing {filteredBooks.length} of {books.length} books
        </p>
      </div>

      {/* Book list */}
      {loading ? (
        <p className="catalogue-message">
          Loading books...
        </p>
      ) : error ? (
        <div className="catalogue-error" role="alert">
          {error}
        </div>
      ) : filteredBooks.length === 0 ? (
        <p className="catalogue-message">
          No books found. Try another search.
        </p>
      ) : (
        <div className="books-grid">

          {filteredBooks.map((book) => (
            <div className="book-item" key={book.id}>

              <BookCard book={book} />

              {/* Edit and Delete buttons */}
              <div className="book-actions">

                <button
                  className="edit-btn"
                  onClick={() => {
                    setEditingBook(book);
                    setShowForm(true);
                  }}
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteBook(book.id)}
                >
                  <Trash2 size={15} />
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>
      )}

      {/* Add and edit form modal */}
      {showForm && (
        <div className="modal-overlay">

          <div className="book-modal">

            <div className="modal-heading">
              <h2>
                {editingBook ? "Edit Book" : "Add New Book"}
              </h2>

              <button
                className="close-modal-btn"
                aria-label="Close form"
                onClick={() => {
                  setShowForm(false);
                  setEditingBook(undefined);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <BookForm
              key={editingBook?.id ?? "new-book"}
              initialBook={editingBook}
              onSubmit={handleSaveBook}
              onCancel={() => {
                setShowForm(false);
                setEditingBook(undefined);
              }}
            />

          </div>
        </div>
      )}

    </div>
  );
}

export default ManageBooks;
