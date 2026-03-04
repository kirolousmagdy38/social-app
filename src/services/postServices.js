import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;

export async function getAllPosts() {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios(`${baseUrl}/posts`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function getSinglePost(postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios(`${baseUrl}/posts/${postId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function getHomeFeedPosts() {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios(
      `${baseUrl}/posts/feed?only=following&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function getSavedPosts() {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios(`${baseUrl}/users/bookmarks`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function getPostLikes(postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios(
      `${baseUrl}/posts/${postId}/likes?page=1&limit=20`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function updatePost(formData, postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(`${baseUrl}/posts/${postId}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function deletePost(postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.delete(`${baseUrl}/posts/${postId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function likePost(postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(`${baseUrl}/posts/${postId}/like`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function bookmarkPost(postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(`${baseUrl}/posts/${postId}/bookmark`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}

export async function sharePost(postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.post(`${baseUrl}/posts/${postId}/share`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    throw new Error("An unexpected error occurred");
  }
}
