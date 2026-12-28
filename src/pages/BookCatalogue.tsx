
import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { getBooks } from "../services/bookService";
import useBookStore from "../store/bookStore";

import BookCard from "../components/books/BookCard";

function BookCatalogue() {
  const books = useBookStore((state) => state.books);
  const hasLoaded = useBookStore((state) => state.hasLoaded);
  const setBooks = useBookStore((state) => state.setBooks);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [loading, setLoading] = useState(!hasLoaded);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hasLoaded) return;

    async function loadBooks() {
      try {
        setLoading(true);

        const data = await getBooks();
        setBooks(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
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

  return (
    <div className="catalogue-page">

      <div className="page-heading">
        <div>
          <h1>Book Catalogue</h1>
          <p>Explore the books available in our library.</p>
        </div>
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
        <p>
          Showing {filteredBooks.length} of {books.length} books
        </p>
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
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

    </div>
  );
}

export default BookCatalogue;
