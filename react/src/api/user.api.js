import api from "./axios";

export const getMe = () => {
  return api.get("/users/me");
};

export const createUser = (userData) => {
  return api.post("/users/", userData);
};
