
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

import BookForm from "./BookForm";

describe("BookForm Component", () => {

  it("should display the Add Book form correctly", () => {
    render(
      <BookForm
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(
      screen.getByRole("form", { name: "Add book form" })
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Book Title")).toBeInTheDocument();

    expect(screen.getByLabelText("Author")).toBeInTheDocument();

    expect(screen.getByLabelText("Category")).toBeInTheDocument();

    expect(screen.getByLabelText("ISBN")).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Add Book" })
    ).toBeInTheDocument();
  });

  it("should display an error when required fields are empty", async () => {
    const user = userEvent.setup();

    const mockSubmit = vi.fn();

    render(
      <BookForm
        onSubmit={mockSubmit}
        onCancel={vi.fn()}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Add Book" })
    );

    expect(
      screen.getByRole("alert")
    ).toHaveTextContent("Please complete all required fields.");

    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it("should submit valid book information", async () => {
    const user = userEvent.setup();

    const mockSubmit = vi.fn();

    render(
      <BookForm
        onSubmit={mockSubmit}
        onCancel={vi.fn()}
      />
    );

    await user.type(
      screen.getByLabelText("Book Title"),
      "Atomic Habits"
    );

    await user.type(
      screen.getByLabelText("Author"),
      "James Clear"
    );

    await user.type(
      screen.getByLabelText("ISBN"),
      "9780735211292"
    );

    await user.click(
      screen.getByRole("button", { name: "Add Book" })
    );

    expect(mockSubmit).toHaveBeenCalledTimes(1);

    expect(mockSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Atomic Habits",
        author: "James Clear",
        category: "Fiction",
        isbn: "9780735211292",
        totalCopies: 1,
        availableCopies: 1,
      })
    );
  });

});
