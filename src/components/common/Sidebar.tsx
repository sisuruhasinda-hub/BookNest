import {
     LayoutDashboard,
     BookOpen,
     BookMarked,
     Users, 
     Settings, 
     LogOut, 
    } from "lucide-react";


import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <BookOpen size={30} />
        <h2>BookNest</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav className="sidebar-menu">
        <NavLink to="/" className="nav-link">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/books" className="nav-link">
          <BookOpen size={20} />
          <span>Book Catalogue</span>
        </NavLink>

        <NavLink to="/my-books" className="nav-link">
          <BookMarked size={20} />
          <span>My Books</span>
        </NavLink>

        <NavLink to="/manage-books" className="nav-link">
          <Users size={20} />
          <span>Manage Books</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="nav-link">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        <NavLink to="/login" className="nav-link">
          <LogOut size={20} />
          <span>Logout</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;