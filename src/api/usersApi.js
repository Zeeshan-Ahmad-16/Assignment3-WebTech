import { CITIES, roleForId } from "../data/roles.js";
export async function fetchUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  const data = await response.json();
  return data.map((user) => ({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone,
    city: CITIES[user.id - 1] ?? user.address.city,
    company: user.company.name,
    website: user.website,
    role: roleForId(user.id),
    status: "Active",
  }));
}
