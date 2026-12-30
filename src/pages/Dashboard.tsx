
import {
  BookOpen,
  BookCheck,
  BookCopy,
  Users,
} from "lucide-react";

function Dashboard() {
  const statistics = [
    {
      title: "Total Books",
      value: "10",
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Available Books",
      value: "09",
      icon: BookCheck,
      color: "green",
    },
    {
      title: "Borrowed Books",
      value: "0",
      icon: BookCopy,
      color: "orange",
    },
    {
      title: "Members",
      value: "0",
      icon: Users,
      color: "purple",
    },
  ];

  const recentBooks = [
    {
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Development",
      status: "Available",
    },
    {
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      category: "Fantasy",
      status: "Borrowed",
    },
    {
      title: "Clean Code",
      author: "Robert C. Martin",
      category: "Programming",
      status: "Available",
    },
    {
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      category: "Finance",
      status: "Available",
    },
  ];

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
              {recentBooks.map((book) => (
                <tr key={book.title}>
                  <th scope="row">{book.title}</th>

                  <td>{book.author}</td>

                  <td>{book.category}</td>

                  <td>
                    <span
                      className={`status ${
                        book.status === "Available"
                          ? "available"
                          : "borrowed"
                      }`}
                      aria-label={`Book status: ${book.status}`}
                    >
                      {book.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
