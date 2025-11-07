import axiosInstance from "../config/axiosConfig";
import { ApiConstants } from "../constants/api.constant";

export const blogs = async () => {
  const response = await axiosInstance.get(ApiConstants.blogs);
  return response.data;
};
