
import { useEffect, useState } from "react";
import { Search, Plus, Pencil, Trash2, X } from "lucide-react";

import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";
import useBookStore from "../store/bookStore";

import BookCard from "../components/books/BookCard";
import BookForm from "../components/books/BookForm";

function BookCatalogue() {

  const books = useBookStore((state) => state.books);
  const hasLoaded = useBookStore((state) => state.hasLoaded);
  const setBooks = useBookStore((state) => state.setBooks);
  const addBook = useBookStore((state) => state.addBook);
  const updateBook = useBookStore((state) => state.updateBook);
  const deleteBook = useBookStore((state) => state.deleteBook);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [loading, setLoading] = useState(!hasLoaded);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | undefined>();

  useEffect(() => {

    if (hasLoaded) {
      return;
    }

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

  function handleAddBook(book: Book) {
    addBook(book);
    setShowForm(false);
  }

  function handleEditBook(book: Book) {
    updateBook(book);
    setEditingBook(undefined);
    setShowForm(false);
  }

  function handleDeleteBook(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (confirmed) {
      deleteBook(id);
    }
  }

  return (
    <div className="catalogue-page">

      <div className="page-heading">
        <div>
          <h1>Book Catalogue</h1>
          <p>Explore and manage books in your library.</p>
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

      <div className="catalogue-results">
        <p>Showing {filteredBooks.length} of {books.length} books</p>
      </div>

      {loading ? (

        <p className="catalogue-message">Loading books...</p>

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
              onSubmit={editingBook ? handleEditBook : handleAddBook}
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

export default BookCatalogue;
