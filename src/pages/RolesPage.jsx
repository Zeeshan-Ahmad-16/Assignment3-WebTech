import { Link } from "react-router";
import { usePageTitle, useUsers } from "../context/UsersContext.jsx";
import { PERMISSIONS, ROLES, ROLE_INFO } from "../data/roles.js";
import LoginForm from "../components/LoginForm.jsx";
import RoleBadge from "../components/RoleBadge.jsx";

export default function RolesPage() {
  usePageTitle("Roles & Access");
  const { users, updateUserRole, isAdmin, logout } = useUsers();
  if (!isAdmin) return <LoginForm />;
  return (
    <>
      <div className="row between">
        <span className="muted">Signed in as admin</span>
        <button type="button" className="btn outline" onClick={logout}>
          Sign Out
        </button>
      </div>
      <section className="card table-wrap">
        <h2>Permission matrix</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Role</th>
              {PERMISSIONS.map((p) => (
                <th scope="col" key={p}>
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROLES.map((role) => (
              <tr key={role}>
                <th scope="row">
                  <RoleBadge role={role} />
                </th>
                {PERMISSIONS.map((p) => {
                  const yes = ROLE_INFO[role].allowed.includes(p);
                  return (
                    <td key={p} aria-label={yes ? "Allowed" : "Not allowed"}>
                      {yes ? "✓" : "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="grid">
        {ROLES.map((role) => {
          const members = users.filter((u) => u.role === role);
          return (
            <article className="card" key={role}>
              <div className="row between">
                <RoleBadge role={role} />
                <strong>
                  {members.length} {members.length === 1 ? "user" : "users"}
                </strong>
              </div>
              {members.length === 0 && <p className="muted">No one has this role.</p>}
              {members.map((u) => (
                <div className="member" key={u.id}>
                  <Link to={`/users/${u.id}`}>{u.name}</Link>
                  <select
                    aria-label={`Role for ${u.name}`}
                    value={u.role}
                    onChange={(e) => updateUserRole(u.id, e.target.value)}
                  >
                    {ROLES.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
              ))}
            </article>
          );
        })}
      </section>
    </>
  );
}
