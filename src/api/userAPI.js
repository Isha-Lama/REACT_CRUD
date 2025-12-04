import api from "./api";

// LOGIN USER
export const loginUser = async (credentials) => {
  try {
    const res = await api.post("api/auth/login/", credentials);

    if (res.data.access) {
      // Store access token and user info
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("user", JSON.stringify(res.data));
    }

    return res.data;
  } catch (error) {
    console.error("Login error:", error.response || error.message);
    throw error;
  }
};

// CREATE USER (Admin only)
export const createUser = async (userData) => {
  try {
    const res = await api.post("api/auth/register/", userData);
    return res.data;
  } catch (error) {
    console.error("Create user error:", error.response?.data || error.message);
    throw error;
  }
};

// GET ALL USERS (Admin only)
export const getUsers = async () => {
  try {
    const res = await api.get("api/auth/users/");
    return res.data;
  } catch (error) {
    console.error("Get users error:", error.response?.data || error.message);
    throw error;
  }
};

// UPDATE USER (Admin only)
export const updateUser = async (userId, userData) => {
  try {
    const res = await api.put(`api/auth/users/${userId}/`, userData);
    return res.data;
  } catch (error) {
    console.error("Update user error:", error.response?.data || error.message);
    throw error;
  }
};

// DELETE USER (Admin only)
export const deleteUser = async (userId) => {
  try {
    const res = await api.delete(`api/auth/users/${userId}/`);
    return res.data;
  } catch (error) {
    console.error("Delete user error:", error.response?.data || error.message);
    throw error;
  }
};
