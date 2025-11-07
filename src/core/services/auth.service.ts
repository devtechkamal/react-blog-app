import { Auth } from "../../types/auth.model";
import axiosInstance from "../config/axiosConfig";
import { ApiConstants } from "../constants/api.constant";
import { CommonConstant } from "../constants/common.constant";

export const register = async (user: Auth.Register) => {
  const response = await axiosInstance.post(ApiConstants.auth.register, user);
  return response.data;
};

export const login = async (auth: Auth.Login) => {
  const response = await axiosInstance.post(ApiConstants.auth.login, auth);
  console.log(response);
  const { token } = response.data.data;
  if (token) {
    localStorage.setItem(CommonConstant.USER_TOKEN, token);
  }

  return response.data;
};

export const logout = async () => {
  const response = await axiosInstance.get(ApiConstants.auth.logout);
  localStorage.removeItem(CommonConstant.USER_TOKEN);
  return response.data;
};

export const me = async () => {
  const response = await axiosInstance.get(ApiConstants.auth.user);
  return response.data;
};

export const getToken = () => {
  return localStorage.getItem(CommonConstant.USER_TOKEN) ?? null;
};

export const authenticate = () => {
  const token = localStorage.getItem(CommonConstant.USER_TOKEN);
  if (token) {
    return true;
  }
  return false;
};
