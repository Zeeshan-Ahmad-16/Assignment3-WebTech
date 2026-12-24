import { ROLE_INFO } from "../data/roles.js";
export default function RoleBadge({ role }) {
  const { bg, color } = ROLE_INFO[role];
  return (
    <span className="badge" style={{ background: bg, color }}>
      {role}
    </span>
  );
}
