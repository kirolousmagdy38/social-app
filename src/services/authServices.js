import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;

export async function registerUser(body) {
  try {
    const { data } = await axios.post(`${baseUrl}/users/signup`, body);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // throw the error to be caught in submit()
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function loginUser(body) {
  try {
    const { data } = await axios.post(`${baseUrl}/users/signin`, body);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // throw the error to be caught in submit()
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.error,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function getMyProfile(token) {
  try {
    const { data } = await axios(`${baseUrl}/users/profile-data`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // throw the error to be caught in submit()
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function changePassword(body) {
  try {
    const { token } = localStorage.gatItem("token");
    const { data } = await axios.post(
      `${baseUrl}/users/change-password`,
      body,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // throw the error to be caught in submit()
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.error,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}
