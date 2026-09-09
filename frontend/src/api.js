
import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token")

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Automatically refresh expired access tokens
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    // Only try to refresh when:
    // 1. The server returned 401
    // 2. We haven't already retried this request
    // 3. We have a refresh token
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      localStorage.getItem("refresh_token")
    ) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem("refresh_token")

        const response = await axios.post(
          `${import.meta.env.VITE_API_URL}auth/token/refresh/`,
          {
            refresh: refreshToken,
          }
        )

        const newAccessToken = response.data.access

        localStorage.setItem("access_token", newAccessToken)

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return api(originalRequest)
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError)

        localStorage.removeItem("access_token")
        localStorage.removeItem("refresh_token")

        window.location.reload()

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api

