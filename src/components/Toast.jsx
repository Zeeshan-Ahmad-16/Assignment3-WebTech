import { useEffect } from "react";
import { useUsers } from "../context/UsersContext.jsx";
import { Icon } from "./Icons.jsx";
export default function Toast() {
  const { toastMessage, setToastMessage } = useUsers();
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [toastMessage, setToastMessage]);
  return (
    <div role="status">
      {toastMessage && (
        <div className="toast">
          {toastMessage}
          <button type="button" className="icon-btn" aria-label="Dismiss" onClick={() => setToastMessage("")}>
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  );
}
