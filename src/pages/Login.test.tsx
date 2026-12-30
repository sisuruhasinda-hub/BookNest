
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

import Login from "./Login";
import useAuthStore from "../store/authStore";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Login Component", () => {

  beforeEach(() => {
    mockNavigate.mockClear();

    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
    });
  });

  it("should display the login form correctly", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    expect(
      screen.getByText("Welcome to BookNest")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Email Address")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Sign In" })
    ).toBeInTheDocument();
  });

  it("should display an error for invalid credentials", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    await user.type(
      screen.getByLabelText("Email Address"),
      "wrong@example.com"
    );

    await user.type(
      screen.getByLabelText("Password"),
      "wrongpassword"
    );

    await user.click(
      screen.getByRole("button", { name: "Sign In" })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Invalid email or password."
    );

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  
it("should navigate to Dashboard after successful login", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );

  await user.type(
    screen.getByLabelText("Email Address"),
    "Jhon@gmail.com"
  );

  await user.type(
    screen.getByLabelText("Password"),
    "member123"
  );

  await user.click(
    screen.getByRole("button", { name: "Sign In" })
  );

  expect(mockNavigate).toHaveBeenCalledWith("/");
});


});
