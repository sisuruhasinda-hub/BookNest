
import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { User } from "../types/User";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;

  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const demoUsers: User[] = [
  {
    id: "L001",
    name: "Library Admin",
    email: "sisuru@gmail.com",
    password: "sisuru2007",
    role: "Librarian",
  },
  {
    id: "M001",
    name: "John Member",
    email: "member@gmail.com",
    password: "member123",
    role: "Member",
  },
];

const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (email, password) => {
        const foundUser = demoUsers.find(
          (user) =>
            user.email === email &&
            user.password === password
        );

        if (!foundUser) {
          return false;
        }

        set({
          user: foundUser,
          isAuthenticated: true,
        });

        return true;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "booknest-auth",
    }
  )
);

export default useAuthStore;
