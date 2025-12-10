// src/services/userService.js
import { create } from "domain";
import axiosClient from "./axios"; // ✅ Import axiosClient đã cấu hình

const BASE_PATH = "/user";

const userApi = {
  login: (loginForm: any) => {
    return axiosClient.post(`${BASE_PATH}/login`, loginForm);
  },

  refreshToken: () => {
    return axiosClient.get(`${BASE_PATH}/refresh`);
  },

  getAllUsers: () => {
    return axiosClient.get(`${BASE_PATH}`);
  },

  createUser: (userForm: any) => {
    return axiosClient.post(`${BASE_PATH}/create-account`, userForm);
  },
};

export default userApi;
