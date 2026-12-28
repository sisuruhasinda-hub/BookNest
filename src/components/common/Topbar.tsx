
import { Bell} from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">

      <div className="topbar-user">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={21} />
        </button>

        <div className="user-info">
          <div className="user-avatar">S</div>
          <div>
            <h4>Sisuru Hasinda</h4>
            <p>Librarian</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
