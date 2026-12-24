# Gatehouse

## Run this project
    npm install
    npm run dev

## Idea
Basically 4 types of users , each one have different kind of authority and only adminn can acces the role&access section thru his login credentials.

## React Concepts Map
| Concept | Where to look |
|---|---|
| Components | src/components, src/pages |
| Props | UserCard, UserForm, ConfirmModal, StatCard |
| State / useState | UsersContext, UserForm, UsersDirectoryPage, DashboardLayout |
| useEffect | UsersContext (fetch, storage), DashboardLayout (title), ConfirmModal, Toast |
| useContext | UsersContext (useUsers) |
| Controlled forms | UserForm, directory toolbar |
| fetch | api/usersApi.js |
| .map() keys | UsersDirectoryPage, RolesPage (key={user.id} / key={u.id}) |
| Nested routes | App.jsx, DashboardLayout (Outlet) |
| useNavigate | AddUserPage, EditUserPage, UserProfilePage, DashboardLayout |

## Access and Rol
Username: admin
Password: admin
