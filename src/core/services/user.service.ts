import axiosInstance from "../config/axiosConfig";
import { ApiConstants } from "../constants/api.constant";

export const users = async () => {
  const response = await axiosInstance.get(ApiConstants.users);
  return response.data;
};
