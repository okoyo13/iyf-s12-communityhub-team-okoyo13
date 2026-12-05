const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Read the authentication token saved by AuthContext.
function getAuthHeaders() {
  const token = localStorage.getItem("communityhub_token");

  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Shared API request handler.
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (response.status === 401) {
    localStorage.removeItem("communityhub_token");
    throw new Error(data.message || "Session expired. Please log in again.");
  }

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

// Authentication endpoints.
export const authAPI = {
  register: (userData) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
};

// User profile endpoints.
export const usersAPI = {
  getMe: () => request("/users/me"),

  updateMe: (userData) =>
    request("/users/me", {
      method: "PUT",
      body: JSON.stringify(userData),
    }),

  getAll: () => request("/users"),

  getById: (id) => request(`/users/${id}`),

  getPosts: (id) => request(`/users/${id}/posts`),
};

// Post endpoints.
export const postsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/posts${query ? `?${query}` : ""}`);
  },

  getById: (id) => request(`/posts/${id}`),

  create: (postData) =>
    request("/posts", {
      method: "POST",
      body: JSON.stringify(postData),
    }),

  update: (id, postData) =>
    request(`/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(postData),
    }),

  delete: (id) =>
    request(`/posts/${id}`, {
      method: "DELETE",
    }),

  like: (id) =>
    request(`/posts/${id}/like`, {
      method: "PATCH",
    }),
};

// Comment endpoints.
export const commentsAPI = {
  getByPost: (postId) => request(`/posts/${postId}/comments`),

  create: (postId, commentData) =>
    request(`/posts/${postId}/comments`, {
      method: "POST",
      body: JSON.stringify(commentData),
    }),

  delete: (postId, commentId) =>
    request(`/posts/${postId}/comments/${commentId}`, {
      method: "DELETE",
    }),
};


