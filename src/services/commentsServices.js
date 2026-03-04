import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;
export async function getPostComments(postId, numOfPage = 1, limitOfPage = 10) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios(`${baseUrl}/posts/${postId}/comments`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        page: numOfPage,
        limit: limitOfPage,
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

export async function createComment(postId, formData) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.post(
      `${baseUrl}/posts/${postId}/comments`,
      formData,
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
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function createPost( formData) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.post(`${baseUrl}/posts`, formData, {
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
