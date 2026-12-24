import { Link } from "react-router";
import { usePageTitle } from "../context/UsersContext.jsx";
function Missing({ title }) {
  return (
    <div className="card empty">
      <h2>{title}</h2>
      <p>It may have been removed, or the address is wrong.</p>
      <Link to="/users" className="btn primary">
        Back to Users
      </Link>
    </div>
  );
}
export function UserNotFound() {
  return <Missing title="User not found" />;
}
export default function NotFoundPage() {
  usePageTitle("Not Found");
  return <Missing title="Page not found" />;
}
