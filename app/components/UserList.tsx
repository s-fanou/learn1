"use client"; // 🔴 NEXT.JS: Required because we use useState

import { useState } from "react";

// 🟢 REACT: We define a TypeScript type for a User object
interface User {
  id: number;
  name: string;
  role: string;
}

// 🟢 REACT: Initial data - defined OUTSIDE the component.
// This is just a plain JS array, nothing special.
const initialUsers: User[] = [
  { id: 1, name: "Alice", role: "Developer" },
  { id: 2, name: "Bob", role: "Designer" },
  { id: 3, name: "Carol", role: "Manager" },
];

export default function UserList() {

  // 🟢 REACT: State can hold ANY type - here it holds an array of User objects.
  // Equivalent in Vue:  const users = ref([...initialUsers])
  const [users, setUsers] = useState<User[]>(initialUsers);

  // 🟢 REACT: State for the input field value - a string
  // Equivalent in Vue:  const newName = ref("")
  const [newName, setNewName] = useState("");

  // 🟢 REACT: Add a user to the list.
  // IMPORTANT: Never mutate state directly (no users.push()).
  // Always create a NEW array and pass it to setUsers.
  // This is a key React rule - state must be treated as IMMUTABLE.
  function handleAddUser() {
    if (newName.trim() === "") return; // guard against empty input

    const newUser: User = {
      id: Date.now(), // quick way to get a unique id
      name: newName,
      role: "New User",
    };

    // We use spread (...users) to copy the existing array, then add the new user
    setUsers([...users, newUser]);

    // Reset the input field back to empty
    setNewName("");
  }

  // 🟢 REACT: Remove a user by filtering them out.
  // Again - we do NOT modify the existing array.
  // filter() returns a NEW array, which we pass to setUsers.
  function handleRemoveUser(id: number) {
    setUsers(users.filter((user) => user.id !== id));
  }

  return (
    <div style={{ border: "1px solid #28a745", borderRadius: "8px", padding: "20px", margin: "10px" }}>
      <h3>User List ({users.length} users)</h3>

      {/* 🟢 REACT: Controlled Input.
          'value={newName}' binds the input to our state (like v-model in Vue).
          'onChange' fires every time the user types.
          Together they make a "controlled input" - React owns the value.
          Equivalent in Vue: <input v-model="newName" /> */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <input
          type="text"
          placeholder="Enter name..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button onClick={handleAddUser}>Add User</button>
      </div>

      {/* 🟢 REACT: Rendering a list - we use the .map() array method.
          This is equivalent to v-for in Vue.
          The 'key' prop is REQUIRED - it helps React track which items changed.
          Always use a unique id as the key, never use the array index. */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((user) => (
          <li
            key={user.id}
            style={{ display: "flex", justifyContent: "space-between", padding: "8px", borderBottom: "1px solid #eee" }}
          >
            <span>{user.name} — {user.role}</span>
            {/* 🟢 REACT: When you need to pass an argument to an event handler,
                wrap it in an arrow function. Otherwise handleRemoveUser(user.id)
                would be called immediately on render, not on click. */}
            <button
              onClick={() => handleRemoveUser(user.id)}
              style={{ color: "red", cursor: "pointer" }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
