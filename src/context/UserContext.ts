import { createContext, useContext } from "react";

export interface UserContextValue {
  user: string;
  login: (username: string) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function useUserContext(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUserContext must be used within a UserContextProvider");
  }
  return ctx;
}

export default UserContext;
