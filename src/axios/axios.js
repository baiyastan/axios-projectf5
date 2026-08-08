import axios from "axios";


const apiClient = axios.create({
    baseURL: "https://authlearn.onrender.com/api"
})

apiClient.interceptors.request.use((config) => {
    const access_token = localStorage.getItem("access")

    if (access_token) {
        config.headers.Authorization = `Bearer ${access_token}`
    }
    return config
})

apiClient.interceptors.response.use((response) => response,

    async (error) => {
        const onginalRequest = error.config;

        if (error.response?.status === 401 && !onginalRequest._retry) {
            onginalRequest._retry = true;

            try {
                const refresh = localStorage.getItem("refresh")
                const res = await axios.post("https://authlearn.onrender.com/api/auth/token/refresh/", { refresh })

                localStorage.setItem("access", res.data.access)
                if (res.data.refresh) {
                    localStorage.setItem("refresh", res.data.refresh)
                }
                onginalRequest.headers.Authorization = `Bearer ${res.data.access}`;
                return apiClient(onginalRequest)
            } catch (refreshError) {
                localStorage.removeItem("access")
                localStorage.removeItem("refresh")
                window.location.href = "/login";
                return Promise.reject(refreshError)
            }
        }
        return Promise.reject(error)
    }

)

export default apiClient