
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
      value: "1,250",
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Available Books",
      value: "980",
      icon: BookCheck,
      color: "green",
    },
    {
      title: "Borrowed Books",
      value: "270",
      icon: BookCopy,
      color: "orange",
    },
    {
      title: "Members",
      value: "450",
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
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your library overview.</p>
        </div>

        <button className="primary-btn">
          + Add New Book
        </button>
      </div>

      <div className="stats-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={25} />
              </div>

              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h2>Recent Books</h2>
            <p>Recently added books in your library</p>
          </div>

          <button className="view-btn">
            View All
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Book Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentBooks.map((book) => (
                <tr key={book.title}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>
                    <span
                      className={`status ${
                        book.status === "Available"
                          ? "available"
                          : "borrowed"
                      }`}
                    >
                      {book.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
