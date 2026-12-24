import { useNavigate, useParams } from "react-router";
import { usePageTitle, useUsers } from "../context/UsersContext.jsx";
import UserForm from "../components/UserForm.jsx";
import { UserNotFound } from "./NotFoundPage.jsx";
export default function EditUserPage() {
  usePageTitle("Edit User");
  const { id } = useParams();
  const { users, updateUser } = useUsers();
  const navigate = useNavigate();
  const user = users.find((u) => String(u.id) === id);
  if (!user) return <UserNotFound />;
  const back = () => navigate(`/users/${user.id}`);
  return (
    <UserForm
      key={user.id}
      initialValues={user}
      submitLabel="Save Changes"
      onCancel={back}
      onSubmit={(data) => {
        updateUser(user.id, data);
        back();
      }}
    />
  );
}
