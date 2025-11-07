import { Category } from "../../types/category.model";
import axiosInstance from "../config/axiosConfig";
import { ApiConstants } from "../constants/api.constant";

export const categories = async () => {
  const response = await axiosInstance.get(ApiConstants.category);
  return response.data;
};

export const storeCategory = async (category: Category) => {
  const response = await axiosInstance.post(ApiConstants.category, category);
  return response.data;
};

export const updateCategory = async (id: number, category: Category) => {
  const response = await axiosInstance.post(
    `${ApiConstants.category}/${id}`,
    category
  );
  return response.data;
};
