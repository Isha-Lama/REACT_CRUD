import { useState, useEffect } from "react";
import { createUser, getUsers, updateUser, deleteUser } from "../api/userAPI";

export default function UserPage({ onLogout }) {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    user_role: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      console.log(data);
      setUsers(Array.isArray(data.data)? data.data : data.data || []);
    } catch (err) {
      console.error("Fetch users error:", err);
      setMessage("Failed to load users. Admin token required.");
      setUsers([]);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!form.username || !form.email || !form.password || !form.user_role) {
      setMessage("All fields are required!");
      return false;
    }
    if (form.password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      return false;
    }
    return true;
  };

  const handleCreate = async () => {
    if (!validateForm()) return;

    const payload = {
      username: form.username,
      email: form.email,
      password: form.password,
      user_role: form.user_role,
    };

    try {
      console.log("Creating user with payload:", payload);
      await createUser(payload);
      setMessage("User created successfully!");
      resetForm();
      fetchUsers();
    } catch (err) {
      console.error("Create user error:", err.response?.data || err.message);
      setMessage("Create failed: " + JSON.stringify(err.response?.data));
    }
  };

  const handleUpdate = async () => {
    if (!validateForm()) return;

    const payload = {
      username: form.username,
      email: form.email,
      password: form.password,
      user_role: form.user_role,
    };

    try {
      console.log("Updating user with payload:", payload);
      await updateUser(editingId, payload);
      setMessage("User updated successfully!");
      resetForm();
      setEditingId(null);
      fetchUsers();
    } catch (err) {
      console.error("Update user error:", err.response?.data || err.message);
      setMessage("Update failed: " + JSON.stringify(err.response?.data));
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setForm({
      username: user.username,
      email: user.email,
      password: "",
      user_role: user.user_role || "",
    });
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setMessage("User deleted successfully!");
      fetchUsers();
    } catch (err) {
      console.error("Delete user error:", err.response?.data || err.message);
      setMessage("Delete failed: " + JSON.stringify(err.response?.data));
    }
  };

  const resetForm = () => {
    setForm({
      username: "",
      email: "",
      password: "",
      user_role: "",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    if (onLogout) onLogout();
  };

  return (
    <div>
      <h2>Admin User Management</h2>
      <button onClick={handleLogout}>Logout</button>
      {message && <p>{message}</p>}

      <div>
        <input
          name="username"
          value={form.username}
          placeholder="Username"
          onChange={handleChange}
        />
        <input
          name="email"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          value={form.password}
          placeholder="Password (min 8 chars)"
          onChange={handleChange}
        />
        <input
          name="user_role"
          value={form.user_role}
          placeholder="User Role"
          onChange={handleChange}
        />

        {editingId ? (
          <button onClick={handleUpdate}>Update User</button>
        ) : (
          <button onClick={handleCreate}>Create User</button>
        )}
      </div>

      <h3>All Users</h3>
      <ul>
        {Array.isArray(users) && users.length > 0 ? (
          users.map((user) => (
            <li key={user.id}>
              {user.username} — {user.email} — Role: {user.user_role}
              <button onClick={() => handleEdit(user)}>Edit</button>
              <button onClick={() => handleDelete(user.id)}>Delete</button>
            </li>
          ))
        ) : (
          <li>No users found.</li>
        )}
      </ul>
    </div>
  );
}
