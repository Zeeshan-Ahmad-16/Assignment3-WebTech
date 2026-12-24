import { Link } from "react-router";
import UserAvatar from "./UserAvatar.jsx";
import RoleBadge from "./RoleBadge.jsx";
import { Icon } from "./Icons.jsx";
export default function UserCard({ user, onDeleteClick }) {
  return (
    <article className="card user-card">
      <div className="row between">
        <UserAvatar name={user.name} role={user.role} />
        <div className="row">
          <span
            className={`dot ${user.status.toLowerCase()}`}
            title={user.status}
            aria-label={user.status}
            role="img"
          />
          <RoleBadge role={user.role} />
        </div>
      </div>
      <h2>{user.name}</h2>
      <p className="muted">{user.username ? `@${user.username}` : user.email}</p>
      <p className="row">
        <Icon name="pin" /> {user.city}
      </p>
      <p className="row">
        <Icon name="phone" /> {user.phone}
      </p>
      <div className="row actions">
        <Link to={`/users/${user.id}`} className="btn outline grow">
          View Profile
        </Link>
        <Link to={`/users/${user.id}/edit`} className="icon-btn" aria-label={`Edit ${user.name}`}>
          <Icon name="edit" />
        </Link>
        <button
          type="button"
          className="icon-btn danger-text"
          aria-label={`Delete ${user.name}`}
          onClick={() => onDeleteClick(user)}
        >
          <Icon name="trash" />
        </button>
      </div>
    </article>
  );
}
