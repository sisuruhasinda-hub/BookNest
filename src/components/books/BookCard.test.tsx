
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import BookCard from "./BookCard";
import type { Book } from "../../types/Book";

describe("BookCard Component", () => {

  const sampleBook: Book = {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    isbn: "9780735211292",
    publishedYear: 2018,
    totalCopies: 5,
    availableCopies: 3,
  };

  it("should display the book details correctly", () => {
    const { container } = render(
      <BookCard book={sampleBook} />
    );

    expect(screen.getByText("Atomic Habits")).toBeInTheDocument();
    expect(screen.getByText("By James Clear")).toBeInTheDocument();
    expect(screen.getByText("Published: 2018")).toBeInTheDocument();
    expect(screen.getByText("Available")).toBeInTheDocument();

    expect(
      container.querySelector(".book-copies")
    ).toHaveTextContent("3/5 copies");
  });

  it("should display unavailable when no copies are available", () => {
    const unavailableBook: Book = {
      ...sampleBook,
      availableCopies: 0,
    };

    const { container } = render(
      <BookCard book={unavailableBook} />
    );

    expect(screen.getByText("Unavailable")).toBeInTheDocument();

    expect(
      container.querySelector(".book-copies")
    ).toHaveTextContent("0/5 copies");
  });

});
