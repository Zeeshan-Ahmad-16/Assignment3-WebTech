import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { usePageTitle, useUsers } from "../context/UsersContext.jsx";
import { PERMISSIONS, ROLES, ROLE_INFO } from "../data/roles.js";
import UserAvatar from "../components/UserAvatar.jsx";
import RoleBadge from "../components/RoleBadge.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import { UserNotFound } from "./NotFoundPage.jsx";

export default function UserProfilePage() {
  usePageTitle("User Profile");
  const { id } = useParams();
  const { users, updateUserRole, updateUserStatus, deleteUser, isAdmin } = useUsers();
  const [confirming, setConfirming] = useState(false);
  const navigate = useNavigate();
  const user = users.find((u) => String(u.id) === id);
  if (!user) return <UserNotFound />;

  const active = user.status === "Active";
  const site =
    user.website && (/^https?:\/\//i.test(user.website) ? user.website : `https://${user.website}`);
  const details = [
    ["Email", user.email],
    ["Phone", user.phone],
    ["Location", user.city],
    ["Company", user.company],
    ["Username", user.username],
  ];

  return (
    <div className="profile">
      <section className="card">
        <div className="row">
          <UserAvatar name={user.name} role={user.role} size={72} />
          <div>
            <h2>{user.name}</h2>
            <div className="row">
              <RoleBadge role={user.role} />
              <span>{user.status}</span>
            </div>
          </div>
        </div>
        <dl>
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value || "Not provided"}</dd>
            </div>
          ))}
          <div>
            <dt>Website</dt>
            <dd>
              {site ? (
                <a href={site} target="_blank" rel="noreferrer">
                  {user.website}
                </a>
              ) : (
                "Not provided"
              )}
            </dd>
          </div>
        </dl>
        <div className="row">
          <Link to={`/users/${user.id}/edit`} className="btn primary">
            Edit
          </Link>
          <button type="button" className="btn danger" onClick={() => setConfirming(true)}>
            Delete
          </button>
        </div>
      </section>
      <section className="card">
        <h2>Access</h2>
        <div className="field">
          <label htmlFor="quick-role">Access Role</label>
          <select
            id="quick-role"
            disabled={!isAdmin}
            value={user.role}
            onChange={(e) => updateUserRole(user.id, e.target.value)}
          >
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        {!isAdmin && (
          <p className="muted">
            <Link to="/roles">Sign in</Link> to change roles.
          </p>
        )}
        <button
          type="button"
          role="switch"
          aria-checked={active}
          className={active ? "btn primary" : "btn outline"}
          onClick={() => updateUserStatus(user.id, active ? "Inactive" : "Active")}
        >
          Status: {user.status}
        </button>
        <h3>Permissions</h3>
        <ul className="perms">
          {PERMISSIONS.map((p) => {
            const yes = ROLE_INFO[user.role].allowed.includes(p);
            return (
              <li key={p} className={yes ? "" : "muted"}>
                {yes ? "✓" : "✕"} {p}
              </li>
            );
          })}
        </ul>
      </section>
      <ConfirmModal
        open={confirming}
        title="Remove user?"
        message={`Deleting ${user.name} removes this record.`}
        confirmLabel="Remove User"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          deleteUser(user.id);
          navigate("/users");
        }}
      />
    </div>
  );
}
