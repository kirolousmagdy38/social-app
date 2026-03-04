// import axios from "axios";

// const baseUrl = import.meta.env.VITE_BASE_URL;

// export async function getNotifications() {
//   try {
//     const token = localStorage.getItem("token");
//     const { data } = await axios(
//       `${baseUrl}/notifications?unread=false&page=1&limit=10`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       },
//     );
//     return data;
//   } catch (error) {
//     if (axios.isAxiosError(error)) {
//       // throw the error to be caught in submit()
//       throw new Error(
//         error.response?.data?.message ||
//           error.message ||
//           error.response?.data?.errors,
//       );
//     }
//     throw new Error("An unexpected error occurred");
//   }
// }

// export async function getUnReadCountNotifications() {
//   try {
//     const token = localStorage.getItem("token");
//     const { data } = await axios(`${baseUrl}/notifications/unread-count`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     return data;
//   } catch (error) {
//     if (axios.isAxiosError(error)) {
//       // throw the error to be caught in submit()
//       throw new Error(
//         error.response?.data?.message ||
//           error.message ||
//           error.response?.data?.errors,
//       );
//     }
//     throw new Error("An unexpected error occurred");
//   }
// }

// export async function markNotificationAsRead(notificationId) {
//   try {
//     const token = localStorage.getItem("token");
//     const { data } = await axios.patch(
//       `${baseUrl}/notifications/${notificationId}/read`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       },
//     );
//     return data;
//   } catch (error) {
//     if (axios.isAxiosError(error)) {
//       // throw the error to be caught in submit()
//       throw new Error(
//         error.response?.data?.message ||
//           error.message ||
//           error.response?.data?.errors,
//       );
//     }
//     throw new Error("An unexpected error occurred");
//   }
// }

// export async function markAllAsRead() {
//   try {
//     const token = localStorage.getItem("token");
//     const { data } = await axios.patch(`${baseUrl}/notifications/read-all`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     return data;
//   } catch (error) {
//     if (axios.isAxiosError(error)) {
//       // throw the error to be caught in submit()
//       throw new Error(
//         error.response?.data?.message ||
//           error.message ||
//           error.response?.data?.errors,
//       );
//     }
//     throw new Error("An unexpected error occurred");
//   }
// }

import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;

export async function getNotifications(page = 1, limit = 10, unread = false) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.get(`${baseUrl}/notifications`, {
      params: { unread, page, limit },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data; // Returns the full response { success, message, data, meta }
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

export async function getUnReadCountNotifications() {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.get(`${baseUrl}/notifications/unread-count`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data; // Returns { success, message, data: { unreadCount } }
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

export async function markNotificationAsRead(notificationId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.patch(
      `${baseUrl}/notifications/${notificationId}/read`,
      {}, // Empty body (second parameter)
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

export async function markAllAsRead() {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.patch(
      `${baseUrl}/notifications/read-all`,
      {}, // Empty body (second parameter)
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data; // Returns { success, message, data: { modifiedCount } }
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
