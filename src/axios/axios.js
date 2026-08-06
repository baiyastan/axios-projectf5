import axios from "axios";


const apiClient = axios.create({
    baseURL: "https://authlearn.onrender.com/api"
})

export default apiClient