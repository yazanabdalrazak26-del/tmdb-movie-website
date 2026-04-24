import axios from "axios";

const API_KEY = import.meta.env.VITE_TDMB_API_KEY;
const BASE_URL = `https://api.themoviedb.org/3`;


export const apiClient = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY
    },
    timeout: 10000
})

apiClient.interceptors.response.use(
    (response) => response,

    (error) => {
        if (error.response?.status === 404) {
            console.log('Movie not found');
        }
        if (error.response?.status === 401) {
            console.log('Invalid API key');
        }
        return Promise.reject(error);
    }
)