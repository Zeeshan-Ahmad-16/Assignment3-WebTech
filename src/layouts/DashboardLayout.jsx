import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { useUsers } from "../context/UsersContext.jsx";
import { LoadState } from "../pages/UsersDirectoryPage.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import Toast from "../components/Toast.jsx";
import { Icon } from "../components/Icons.jsx";

export default function DashboardLayout() {
  const { users, pageTitle, resetDemoData, isAdmin } = useUsers();
  const [open, setOpen] = useState(() => window.innerWidth > 760);
  const closeOnMobile = () => window.innerWidth <= 760 && setOpen(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const navigate = useNavigate();
  const isList = pageTitle === "Users";
  const crumbs = ["Dashboard", ...(isList || pageTitle === "Roles & Access" ? [] : ["Users"]), pageTitle];

  useEffect(() => {
    document.title = `${pageTitle}${isList && users ? ` (${users.length})` : ""} — Gatehouse`;
  }, [pageTitle, isList, users]);

  return (
    <div className="shell">
      {open && (
        <button type="button" className="overlay" aria-label="Close menu" onClick={() => setOpen(false)} />
      )}
      <aside className={open ? "sidebar open" : "sidebar closed"}>
        <div className="brand">
          <Icon name="shield" /> Gatehouse
          <button
            type="button"
            className="icon-btn close"
            aria-label="Close sidebar"
            onClick={() => setOpen(false)}
          >
            <Icon name="close" />
          </button>
        </div>
        <nav onClick={closeOnMobile}>
          <NavLink to="/users" end className={({ isActive }) => (isActive || isList ? "active" : "")}>
            <Icon name="users" /> Users
          </NavLink>
          <NavLink to="/users/new">
            <Icon name="plus" /> Add User
          </NavLink>
          <NavLink to="/roles">
            <Icon name="shield" /> Roles &amp; Access
          </NavLink>
        </nav>
        {isAdmin && (
          <button
            type="button"
            className="reset"
            onClick={() => {
              closeOnMobile();
              setConfirmReset(true);
            }}
          >
            Reset Demo Data
          </button>
        )}
      </aside>
      <div className="main">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn menu"
            aria-label="Toggle sidebar"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <Icon name="menu" />
          </button>
          <div className="heading">
            <h1>{pageTitle}</h1>
            <p aria-label="Breadcrumb">{crumbs.join(" > ")}</p>
          </div>
          <Link to="/users/new" className="btn primary">
            + Add User
          </Link>
        </header>
        <Toast />
        <main>{users ? <Outlet /> : <LoadState />}</main>
      </div>
      <ConfirmModal
        open={confirmReset}
        title="Reset demo data?"
        message="All your saved additions, edits and deletions will be discarded."
        confirmLabel="Reset Data"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false);
          resetDemoData();
          navigate("/users");
        }}
      />
    </div>
  );
}
