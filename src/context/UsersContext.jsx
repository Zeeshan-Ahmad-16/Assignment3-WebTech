import { createContext, useContext, useEffect, useState } from "react";
import { fetchUsers } from "../api/usersApi.js";
import { FALLBACK_USERS } from "../data/roles.js";

const KEY = "gatehouse.users";
const UsersContext = createContext(null);

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function UsersProvider({ children }) {
  // Demo-only sign-in: credentials in front-end code are visible to anyone. A refresh signs out.
  const [isAdmin, setIsAdmin] = useState(false);
  const login = (username, password) => {
    const ok = username.trim() === "admin" && password === "admin";
    setIsAdmin(ok);
    return ok;
  };
  const logout = () => setIsAdmin(false);
  const [users, setUsers] = useState(readSaved); // null means not loaded yet
  const [request, setRequest] = useState(() => (readSaved() ? 0 : 1));
  const [loading, setLoading] = useState(request > 0);
  const [error, setError] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [pageTitle, setPageTitle] = useState("Users");

  useEffect(() => {
    if (request === 0) return;
    // Cleanup flag: ignore responses that arrive after this effect is replaced or unmounted.
    let active = true;
    setLoading(true);
    setError("");
    fetchUsers()
      .then((data) => active && setUsers(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [request]);

  // Sync to localStorage; skipped until data exists so a failed load saves nothing.
  useEffect(() => {
    if (!users) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(users));
    } catch {
      setToastMessage("Could not save changes in this browser.");
    }
  }, [users]);

  const patch = (id, changes, message) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...changes } : u)));
    setToastMessage(message);
  };
  const addUser = (data) => {
    const id = Date.now();
    setUsers((prev) => [...prev, { ...data, id }]);
    setToastMessage(`${data.name} was added.`);
  };
  const updateUser = (id, data) => patch(id, data, `${data.name} was updated.`);
  const updateUserRole = (id, role) => patch(id, { role }, `Role changed to ${role}.`);
  const updateUserStatus = (id, status) => patch(id, { status }, `Status changed to ${status}.`);
  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setToastMessage("User removed.");
  };
  const retryFetch = () => setRequest((prev) => prev + 1);
  const resetDemoData = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
    setUsers(null);
    setToastMessage("");
    retryFetch();
  };
  const loadFallbackUsers = () => {
    setUsers(FALLBACK_USERS);
    setError("");
  };

  return (
    <UsersContext.Provider
      value={{
        isAdmin,
        login,
        logout,
        users,
        loading,
        error,
        toastMessage,
        setToastMessage,
        pageTitle,
        setPageTitle,
        addUser,
        updateUser,
        updateUserRole,
        updateUserStatus,
        deleteUser,
        resetDemoData,
        loadFallbackUsers,
        retryFetch,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
}

export const useUsers = () => useContext(UsersContext);

export function usePageTitle(title) {
  const { setPageTitle } = useUsers();
  useEffect(() => {
    setPageTitle(title);
  }, [title, setPageTitle]);
}
