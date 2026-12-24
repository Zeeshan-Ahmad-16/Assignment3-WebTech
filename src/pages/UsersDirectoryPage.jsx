import { useState } from "react";
import { usePageTitle, useUsers } from "../context/UsersContext.jsx";
import { ROLES } from "../data/roles.js";
import StatCard from "../components/StatCard.jsx";
import UserCard from "../components/UserCard.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";

export function LoadState() {
  const { loading, error, retryFetch, loadFallbackUsers } = useUsers();
  if (error && !loading) {
    return (
      <div className="card empty" role="alert">
        <h2>Could not load users</h2>
        <p>{error}. Check your connection, then retry or use the sample data.</p>
        <div className="row center">
          <button type="button" className="btn primary" onClick={retryFetch}>
            Retry
          </button>
          <button type="button" className="btn outline" onClick={loadFallbackUsers}>
            Load Offline Sample Data
          </button>
        </div>
      </div>
    );
  }
  return (
    <div role="status">
      <p>Loading users...</p>
      <div className="grid">
        {["a", "b", "c", "d"].map((k) => (
          <div key={k} className="card skeleton" />
        ))}
      </div>
    </div>
  );
}

const DEFAULTS = { search: "", role: "All Roles", status: "All", sort: "Name A–Z" };
const SORTS = {
  "Name A–Z": (a, b) => a.name.localeCompare(b.name),
  "Name Z–A": (a, b) => b.name.localeCompare(a.name),
  "Newest First": (a, b) => b.id - a.id,
  Role: (a, b) => ROLES.indexOf(a.role) - ROLES.indexOf(b.role) || a.name.localeCompare(b.name),
};

export default function UsersDirectoryPage() {
  usePageTitle("Users");
  const { users, deleteUser } = useUsers();
  const [filters, setFilters] = useState(DEFAULTS);
  const [target, setTarget] = useState(null);
  const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  const query = filters.search.trim().toLowerCase();
  const visible = users
    .filter((u) =>
      [u.name, u.email, u.username, u.city, u.company].some((v) => (v ?? "").toLowerCase().includes(query)),
    )
    .filter((u) => filters.role === "All Roles" || u.role === filters.role)
    .filter((u) => filters.status === "All" || u.status === filters.status)
    .sort(SORTS[filters.sort]); // safe: filter() already returned a copy
  const filtered = query !== "" || filters.role !== "All Roles" || filters.status !== "All";
  const count = (test) => users.filter(test).length;
  const selects = [
    ["role", "Role", ["All Roles", ...ROLES]],
    ["status", "Status", ["All", "Active", "Inactive"]],
    ["sort", "Sort", Object.keys(SORTS)],
  ];

  return (
    <>
      <section className="stats">
        <StatCard label="Total Users" value={users.length} accent="#0F766E" />
        <StatCard label="Active Users" value={count((u) => u.status === "Active")} accent="#0E8FA8" />
        <StatCard label="Admins" value={count((u) => u.role === "Admin")} accent="#14466B" />
        <StatCard label="Editors" value={count((u) => u.role === "Editor")} accent="#2B7BB0" />
      </section>
      <section className="toolbar">
        <input
          type="search"
          aria-label="Search users"
          placeholder="Search name, email, city, company"
          value={filters.search}
          onChange={(e) => setFilter("search", e.target.value)}
        />
        {selects.map(([key, label, options]) => (
          <select
            key={key}
            aria-label={label}
            value={filters[key]}
            onChange={(e) => setFilter(key, e.target.value)}
          >
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ))}
        {filtered && (
          <button type="button" className="btn outline" onClick={() => setFilters(DEFAULTS)}>
            Clear Filters
          </button>
        )}
      </section>
      {visible.length > 0 ? (
        <section className="grid">
          {visible.map((user) => (
            <UserCard key={user.id} user={user} onDeleteClick={setTarget} />
          ))}
        </section>
      ) : (
        <div className="card empty">
          <h2>No users found</h2>
          <p>{users.length ? "No one matches these filters." : "Add a user to start your directory."}</p>
          {users.length > 0 && (
            <button type="button" className="btn primary" onClick={() => setFilters(DEFAULTS)}>
              Reset Filters
            </button>
          )}
        </div>
      )}
      <ConfirmModal
        open={target !== null}
        title="Remove user?"
        message={`Deleting ${target?.name} removes this record.`}
        confirmLabel="Remove User"
        onCancel={() => setTarget(null)}
        onConfirm={() => {
          deleteUser(target.id);
          setTarget(null);
        }}
      />
    </>
  );
}
