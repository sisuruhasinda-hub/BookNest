
import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import useAuthStore from "../../store/authStore";

describe("ProtectedRoute Component", () => {

  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
    });
  });

  it("should allow an authenticated user to access a protected page", () => {
    useAuthStore.setState({
      user: {
        id: "M001",
        name: "John Member",
        email: "Jhon@gmail.com",
        password: "member123",
        role: "Member",
      },
      isAuthenticated: true,
    });

    render(
      <MemoryRouter initialEntries={["/protected"]}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route
              path="/protected"
              element={<h1>Protected Page</h1>}
            />
          </Route>
          <Route
            path="/login"
            element={<h1>Login Page</h1>}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Protected Page")
    ).toBeInTheDocument();
  });

  it("should redirect an unauthenticated user to Login", () => {
    render(
      <MemoryRouter initialEntries={["/protected"]}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route
              path="/protected"
              element={<h1>Protected Page</h1>}
            />
          </Route>
          <Route
            path="/login"
            element={<h1>Login Page</h1>}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Login Page")
    ).toBeInTheDocument();
  });

  it("should prevent a Member from accessing a Librarian-only page", () => {
    useAuthStore.setState({
      user: {
        id: "M001",
        name: "John Member",
        email: "Jhon@gmail.com",
        password: "member123",
        role: "Member",
      },
      isAuthenticated: true,
    });

    render(
      <MemoryRouter initialEntries={["/manage-books"]}>
        <Routes>
          <Route
            element={<ProtectedRoute allowedRoles={["Librarian"]} />}
          >
            <Route
              path="/manage-books"
              element={<h1>Manage Books Page</h1>}
            />
          </Route>

          <Route
            path="/"
            element={<h1>Dashboard Page</h1>}
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Dashboard Page")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Manage Books Page")
    ).not.toBeInTheDocument();
  });

});
