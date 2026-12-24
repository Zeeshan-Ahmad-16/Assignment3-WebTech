import { ROLE_INFO } from "../data/roles.js";
export default function UserAvatar({ name, role, size = 48 }) {
  const parts = name.trim().split(/\s+/);
  const initials = (parts[0][0] + (parts.length > 1 ? parts.at(-1)[0] : "")).toUpperCase();
  const { bg, color } = ROLE_INFO[role];
  return (
    <span
      className="avatar"
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size / 2.8, background: bg, color }}
    >
      {initials}
    </span>
  );
}
