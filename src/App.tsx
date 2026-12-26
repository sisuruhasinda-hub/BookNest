
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import BookCatalogue from "./pages/BookCatalogue";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/books" element={<BookCatalogue/>}/>
      </Route>
    </Routes>
  );
}

export default App;
