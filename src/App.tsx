
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import BookCatalogue from "./pages/BookCatalogue";
import MyBooks from "./pages/MyBooks";
import ManageBooks from "./pages/ManageBooks";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
       <Route path="/login" element={<Login />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/books" element={<BookCatalogue/>}/>
        <Route path="/my-books" element={<MyBooks />} />
        <Route path="/manage-books" element={<ManageBooks />} />
      </Route>
    </Routes>
  );
}

export default App;
