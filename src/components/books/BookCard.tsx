
import type { Book } from "../../types/Book";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  const isAvailable = book.availableCopies > 0;

  const coverUrl = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;


  return (
    <article className="book-card">

      <div className="book-cover">
        <img
          src={coverUrl}
          alt={`Cover of ${book.title}`}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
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
