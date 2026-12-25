
import { Bell, Search } from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search books, authors..."
        />
      </div>

      <div className="topbar-user">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={21} />
        </button>

        <div className="user-info">
          <div className="user-avatar">L</div>
          <div>
            <h4>Library Admin</h4>
            <p>Librarian</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
