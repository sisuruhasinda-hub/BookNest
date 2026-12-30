import {
     LayoutDashboard,
     BookOpen,
     BookMarked,
     Users, 
     LogOut,
    } from "lucide-react";


import { NavLink, useNavigate } from "react-router-dom";

import useAuthStore from "../../store/authStore";

function Sidebar() {

  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <aside className="sidebar" aria-label="Main sidebar">
      <div className="sidebar-logo">
        <BookOpen size={30} aria-hidden="true" />
        <h2>BookNest</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav className="sidebar-menu" aria-label="Main navigation">
        <NavLink to="/" className="nav-link">
          <LayoutDashboard size={20} aria-hidden="true" />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/books" className="nav-link">
          <BookOpen size={20}  aria-hidden="true" />
          <span>Book Catalogue</span>
        </NavLink>


      {user?.role === "Member" && (
        <NavLink to="/my-books" className="nav-link">
          <BookMarked size={20}  aria-hidden="true"/>
          <span>My Books</span>
        </NavLink>

      )}

      {user?.role === "Librarian" && (
        <NavLink to="/manage-books" className="nav-link">
          <Users size={20}  aria-hidden="true"/>
          <span>Manage Books</span>
        </NavLink>
      )}
      </nav>

      <div className="sidebar-bottom">

        {/* Logged-in user information */}
        <div className="sidebar-user">
          <p>Logged in as</p>
          <strong>{user?.name}</strong>
          <span>{user?.role}</span>
        </div>

        {/* Logout button */}
        <button
          type="button"
          className="nav-link sidebar-logout"
          onClick={handleLogout}
          aria-label="Log out of BookNest"
        >
          <LogOut size={20} aria-hidden="true"/>
          <span>Logout</span>
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;