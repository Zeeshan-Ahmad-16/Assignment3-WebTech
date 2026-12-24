export const ROLES = ["Admin", "Editor", "Moderator", "Viewer"];
export const PERMISSIONS = ["View", "Create", "Edit", "Delete", "Manage Roles"];
export const ROLE_INFO = {
  Admin: { bg: "#14466B", color: "#FFFFFF", allowed: PERMISSIONS },
  Editor: { bg: "#DDEEFB", color: "#0B5484", allowed: ["View", "Create", "Edit"] },
  Moderator: { bg: "#D5E3EA", color: "#1F4A5C", allowed: ["View", "Edit", "Delete"] },
  Viewer: { bg: "#ECEFF2", color: "#45545E", allowed: ["View"] },
};
export const roleForId = (id) => (id === 1 ? "Admin" : id <= 3 ? "Moderator" : id <= 6 ? "Editor" : "Viewer");
export const CITIES = [
  "London",
  "Toronto",
  "Istanbul",
  "Sydney",
  "Dubai",
  "Berlin",
  "Singapore",
  "Tokyo",
  "New York",
  "Cape Town",
];
const seed = [
  ["Leanne Graham", "Bret", "Gwenborough"],
  ["Ervin Howell", "Antonette", "Wisokyburgh"],
  ["Clementine Bauch", "Samantha", "McKenziehaven"],
  ["Patricia Lebsack", "Karianne", "South Elvis"],
  ["Chelsey Dietrich", "Kamren", "Roscoeview"],
  ["Dennis Schulist", "Leopoldo", "South Christy"],
  ["Kurtis Weissnat", "Elwyn", "Howemouth"],
  ["Nicholas Runolfsdottir", "Maxime", "Aliyaview"],
  ["Glenna Reichert", "Delphine", "Bartholomebury"],
  ["Clementina DuBuque", "Moriah", "Lebsackbury"],
];
export const FALLBACK_USERS = seed.map(([name, username, city], i) => ({
  id: i + 1,
  name,
  username,
  city: CITIES[i],
  email: `${username.toLowerCase()}@example.com`,
  phone: `555-01${String(i).padStart(2, "0")}`,
  company: "Sample Company",
  website: "example.com",
  role: roleForId(i + 1),
  status: "Active",
}));
