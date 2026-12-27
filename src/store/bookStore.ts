
import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Book } from "../types/Book";

interface BookStore {
  books: Book[];
  hasLoaded: boolean;

  setBooks: (books: Book[]) => void;
  addBook: (book: Book) => void;
  updateBook: (updatedBook: Book) => void;
  deleteBook: (id: number) => void;
}

const useBookStore = create<BookStore>()(
  persist(
    (set) => ({
      books: [],
      hasLoaded: false,

      setBooks: (books) =>
        set({
          books,
          hasLoaded: true,
        }),

      addBook: (book) =>
        set((state) => ({
          books: [...state.books, book],
        })),

      updateBook: (updatedBook) =>
        set((state) => ({
          books: state.books.map((book) =>
            book.id === updatedBook.id ? updatedBook : book
          ),
        })),

      deleteBook: (id) =>
        set((state) => ({
          books: state.books.filter((book) => book.id !== id),
        })),
    }),
    {
      name: "booknest-books",
    }
  )
);

export default useBookStore;
