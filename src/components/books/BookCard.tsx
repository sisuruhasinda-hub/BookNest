
import type { Book } from "../../types/Book";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  const isAvailable = book.availableCopies > 0;

  return (
    <article className="book-card">

      <div className="book-cover">
        <span>{book.category}</span>
        <div className="book-cover-icon">📖</div>
      </div>

      <div className="book-card-content">

        <h3>{book.title}</h3>

        <p className="book-author">
          By {book.author}
        </p>

        <p className="book-year">
          Published: {book.publishedYear}
        </p>

        <div className="book-card-footer">

          <span
            className={`status ${
              isAvailable ? "available" : "borrowed"
            }`}
          >
            {isAvailable ? "Available" : "Unavailable"}
          </span>

          <span className="book-copies">
            {book.availableCopies}/{book.totalCopies} copies
          </span>

        </div>

      </div>

    </article>
  );
}

export default BookCard;
