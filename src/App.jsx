import { Routes, Route } from "react-router";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import UsersDirectoryPage from "./pages/UsersDirectoryPage.jsx";
import AddUserPage from "./pages/AddUserPage.jsx";
import EditUserPage from "./pages/EditUserPage.jsx";
import UserProfilePage from "./pages/UserProfilePage.jsx";
import RolesPage from "./pages/RolesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<UsersDirectoryPage />} />
        <Route path="users" element={<UsersDirectoryPage />} />
        <Route path="users/new" element={<AddUserPage />} />
        <Route path="users/:id" element={<UserProfilePage />} />
        <Route path="users/:id/edit" element={<EditUserPage />} />
        <Route path="roles" element={<RolesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
