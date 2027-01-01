
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  BookOpen,
  BookCheck,
  BookCopy,
  Users,
} from "lucide-react";

import useBookStore from "../store/bookStore";
import useLoanStore from "../store/loanStore";

import { getBooks } from "../services/bookService";
import { getLoans } from "../services/loanService";

function Dashboard() {
  const navigate = useNavigate();

  // Get data from Zustand stores
  const books = useBookStore((state) => state.books);
  const booksLoaded = useBookStore((state) => state.hasLoaded);
  const setBooks = useBookStore((state) => state.setBooks);

  const loans = useLoanStore((state) => state.loans);
  const loansLoaded = useLoanStore((state) => state.hasLoaded);
  const setLoans = useLoanStore((state) => state.setLoans);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load book and loan data if not already loaded
  useEffect(() => {
    let active = true;

    async function loadDashboardData() {
      try {
        setError("");

        const [bookData, loanData] = await Promise.all([
          booksLoaded ? Promise.resolve(null) : getBooks(),
          loansLoaded ? Promise.resolve(null) : getLoans(),
        ]);

        if (!active) return;

        if (bookData) {
          setBooks(bookData);
        }

        if (loanData) {
          setLoans(loanData);
        }
      } catch {
        if (active) {
          setError("Failed to load dashboard information.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboardData();

    return () => {
      active = false;
    };
  }, [booksLoaded, loansLoaded, setBooks, setLoans]);

  // Calculate dashboard statistics
  const totalBooks = books.length;

  const availableBooks = books.filter(
    (book) => book.availableCopies > 0
  ).length;

  const borrowedBooks = loans.filter(
    (loan) => loan.status === "Borrowed"
  ).length;

  // One demo Member account currently exists in authStore
  const totalMembers = 1;

  const statistics = [
    {
      title: "Total Books",
      value: totalBooks,
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Available Books",
      value: availableBooks,
      icon: BookCheck,
      color: "green",
    },
    {
      title: "Borrowed Books",
      value: borrowedBooks,
      icon: BookCopy,
      color: "orange",
    },
    {
      title: "Members",
      value: totalMembers,
      icon: Users,
      color: "purple",
    },
  ];

  // Display the four most recently added books
  const recentBooks = [...books]
    .reverse()
    .slice(0, 4);

  if (loading) {
    return (
      <div className="dashboard">
        <p role="status">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <p role="alert">{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* Dashboard heading */}
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your library overview.</p>
        </div>
      </div>

      {/* Library statistics */}
      <section
        className="stats-grid"
        aria-label="Library statistics"
      >
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={item.title}>
              <div
                className={`stat-icon ${item.color}`}
                aria-hidden="true"
              >
                <Icon size={25} />
              </div>

              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
            </article>
          );
        })}
      </section>

      {/* Recent books table */}
      <section
        className="content-card"
        aria-labelledby="recent-books-heading"
      >
        <div className="section-heading">
          <div>
            <h2 id="recent-books-heading">
              Recent Books
            </h2>

            <p>Recently added books in your library</p>
          </div>

          <button
            type="button"
            className="view-btn"
            onClick={() => navigate("/books")}
            aria-label="View all books in the catalogue"
          >
            View All
          </button>
        </div>

        <div className="table-container">
          <table>
            <caption className="sr-only">
              Recently added library books and their availability status
            </caption>

            <thead>
              <tr>
                <th scope="col">Book Title</th>
                <th scope="col">Author</th>
                <th scope="col">Category</th>
                <th scope="col">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentBooks.length > 0 ? (
                recentBooks.map((book) => {
                  const status =
                    book.availableCopies > 0
                      ? "Available"
                      : "Borrowed";

                  return (
                    <tr key={book.id}>
                      <th scope="row">{book.title}</th>

                      <td>{book.author}</td>

                      <td>{book.category}</td>

                      <td>
                        <span
                          className={`status ${
                            status === "Available"
                              ? "available"
                              : "borrowed"
                          }`}
                          aria-label={`Book status: ${status}`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4}>
                    No books available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
