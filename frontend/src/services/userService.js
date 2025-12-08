// frontend/src/services/userService.js
import api from "./api";

export const getUserStats = () => {
  return api.get("/users/profile");
};

export const updateProfile = (userData) => {
  return api.put("/users/profile", userData);
};

export const getAllUsers = (page = 1, limit = 10, search = "") => {
  return api.get("/users", { params: { page, limit, search } });
};

export const deleteUser = (userId) => {
  return api.delete(`/users/${userId}`);
};