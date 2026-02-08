import { api } from "@/lib/api";

type LoginPayload = {
  username: string;
  password: string;
};

type RegisterPayload = {
  username: string;
  password: string;
  kelasId?: number | null;
};

type ChangePasswordPayload = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const login = async (loginPayload: LoginPayload) => {
  const res = await api.post("/Auth/login", loginPayload);
  return res.data;
};

const register = async (payload: RegisterPayload) => {
  const res = await api.post("/Auth/register", payload);
  return res.data;
};

const getProfile = async () => {
  const res = await api.get("/Auth/profile");
  return res.data;
};

const changePassword = async (changePasswordPayload: ChangePasswordPayload) => {
  const res = await api.post("/Auth/change-password", changePasswordPayload);
  return res.data;
};

const updateProfile = async (payload: { username: string }) => {
  const res = await api.put("/Auth/profile", payload);
  return res.data;
};

const getRoles = async () => {
  const res = await api.get("/Auth/roles");
  return res.data;
};

export const authService = {
  login,
  register,
  getProfile,
  changePassword,
  updateProfile,
  getRoles,
};