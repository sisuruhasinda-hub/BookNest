
import { useState } from "react";

import type { Book } from "../../types/Book";

interface BookFormProps {
  initialBook?: Book;
  onSubmit: (book: Book) => void;
  onCancel: () => void;
}

function BookForm({
  initialBook,
  onSubmit,
  onCancel,
}: BookFormProps) {

  const [title, setTitle] = useState(initialBook?.title ?? "");
  const [author, setAuthor] = useState(initialBook?.author ?? "");
  const [category, setCategory] = useState(initialBook?.category ?? "Fiction");
  const [isbn, setIsbn] = useState(initialBook?.isbn ?? "");
  const [publishedYear, setPublishedYear] = useState(
    String(initialBook?.publishedYear ?? new Date().getFullYear())
  );
  const [totalCopies, setTotalCopies] = useState(
    String(initialBook?.totalCopies ?? 1)
  );
  const [availableCopies, setAvailableCopies] = useState(
    String(initialBook?.availableCopies ?? 1)
  );

  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const year = Number(publishedYear);
    const total = Number(totalCopies);
    const available = Number(availableCopies);

    if (
      !title.trim() ||
      !author.trim() ||
      !category.trim() ||
      !isbn.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^(?=(?:\d-?){10}$|(?:\d-?){13}$)[\d-]+$/.test(isbn)) {
      setError("Enter a valid 10 or 13 digit ISBN.");
      return;
    }

    if (
      !Number.isInteger(year) ||
      year < 1000 ||
      year > new Date().getFullYear()
    ) {
      setError("Enter a valid published year.");
      return;
    }

    if (
      !Number.isInteger(total) ||
      !Number.isInteger(available) ||
      total < 1 ||
      available < 0 ||
      available > total
    ) {
      setError("Check the total and available copies.");
      return;
    }

    const book: Book = {
      id: initialBook?.id ?? Date.now(),
      title: title.trim(),
      author: author.trim(),
      category,
      isbn,
      publishedYear: year,
      totalCopies: total,
      availableCopies: available,
    };

    onSubmit(book);
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>

      <label htmlFor="book-title">Book Title</label>
      <input
        id="book-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
      />

      <label htmlFor="book-author">Author</label>
      <input
        id="book-author"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
        required
      />

      <label htmlFor="book-category">Category</label>
      <select
        id="book-category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option>Fiction</option>
        <option>Fantasy</option>
        <option>Programming</option>
        <option>Finance</option>
        <option>Self Development</option>
        <option>Productivity</option>
        <option>Science</option>
      </select>

      <label htmlFor="book-isbn">ISBN</label>
      <input
        id="book-isbn"
        value={isbn}
        onChange={(event) => setIsbn(event.target.value)}
        placeholder="10 or 13 digits"
        required
      />

      <label htmlFor="book-year">Published Year</label>
      <input
        id="book-year"
        type="number"
        value={publishedYear}
        onChange={(event) => setPublishedYear(event.target.value)}
        required
      />

      <label htmlFor="book-total">Total Copies</label>
      <input
        id="book-total"
        type="number"
        min="1"
        value={totalCopies}
        onChange={(event) => setTotalCopies(event.target.value)}
        required
      />

      <label htmlFor="book-available">Available Copies</label>
      <input
        id="book-available"
        type="number"
        min="0"
        value={availableCopies}
        onChange={(event) => setAvailableCopies(event.target.value)}
        required
      />

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="book-form-actions">
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="primary-btn">
          {initialBook ? "Save Changes" : "Add Book"}
        </button>
      </div>

    </form>
  );
}

export default BookForm;
