import { useNavigate } from "react-router";
import { usePageTitle, useUsers } from "../context/UsersContext.jsx";
import UserForm from "../components/UserForm.jsx";
export default function AddUserPage() {
  usePageTitle("Add User");
  const { addUser } = useUsers();
  const navigate = useNavigate();
  return (
    <UserForm
      submitLabel="Add User"
      onCancel={() => navigate("/users")}
      onSubmit={(data) => {
        addUser(data);
        navigate("/users");
      }}
    />
  );
}
