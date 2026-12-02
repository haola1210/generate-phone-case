import { ReactNode, useCallback, useState } from "react";
import UserContext from "./UserContext";
import { readStorageJson, writeStorageJson } from "../utils/storage";

const AUTH_STORAGE_KEY = "black";
const SESSION_TTL_MS = 3 * 24 * 60 * 60 * 1000; // 3 days

interface StoredAuthSession {
  u: string;
  t: number;
}

function loadStoredUser(): string {
  const session = readStorageJson<StoredAuthSession>(AUTH_STORAGE_KEY);
  if (!session || typeof session.u !== "string" || typeof session.t !== "number") {
    return "";
  }
  if (Date.now() > session.t) {
    return "";
  }
  return session.u;
}

export function UserContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string>(loadStoredUser);

  const login = useCallback((username: string) => {
    writeStorageJson<StoredAuthSession>(AUTH_STORAGE_KEY, {
      u: username,
      t: Date.now() + SESSION_TTL_MS,
    });
    setUser(username);
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setUser("");
  }, []);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserContextProvider;
