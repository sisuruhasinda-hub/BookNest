
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import BookCatalogue from "./pages/BookCatalogue";
import MyBooks from "./pages/MyBooks";
import ManageBooks from "./pages/ManageBooks";
import Login from "./pages/Login";

import ProtectedRoute from "./components/common/ProtectedRoute";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>

      {/* Public Login Page */}
      <Route path="/login" element={<Login />} />

      {/* All authenticated users */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>

          {/* Dashboard - Both roles */}
          <Route path="/" element={<Dashboard />} />

          {/* Book Catalogue - Both roles */}
          <Route path="/books" element={<BookCatalogue />} />

          {/* Member Only */}
          <Route element={<ProtectedRoute allowedRoles={["Member"]} />}>
            <Route path="/my-books" element={<MyBooks />} />
          </Route>

          {/* Librarian Only */}
          <Route element={<ProtectedRoute allowedRoles={["Librarian"]} />}>
            <Route path="/manage-books" element={<ManageBooks />} />
          </Route>

        </Route>
      </Route>
      {/* 404 Not Found Page */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;
