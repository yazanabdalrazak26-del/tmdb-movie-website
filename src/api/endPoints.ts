import { apiClient } from "./client";
import type { TVshow, ApiResponse, Movie, multiType } from "./types";

'https://api.themoviedb.org/3/trending/movie/week?api_key=YOUR_API_KEY'

export const movieService = {
    getPopularMovies: (page: number = 1) => apiClient.get<ApiResponse<Movie>>('/movie/popular' , {params: {page}}),
    getMovieDetails: (id: number) => apiClient.get<Movie>(`/movie/${id}`),
    // searchMovies: (query: string , page: number) => apiClient.get<ApiResponse<Movie>>('/search/movie', {params: {query , page}}),
    getMovieGener: (with_genres: number , page: number) => apiClient.get<ApiResponse<Movie>>(`/discover/movie` , {params: {with_genres , page}}),
    getTrendingMovies: () => apiClient.get<ApiResponse<Movie>>(`/trending/movie/week`)
}

export const TVService = {
    getPopularTV: (page : number = 1) => apiClient.get<ApiResponse<TVshow>>('/tv/popular' , {params: {page}}),
    getTVGener: (with_genres: number , page: number) => apiClient.get<ApiResponse<Movie>>(`/discover/tv` , {params: {with_genres , page}}),
    // searchTV: (query: string , page: number = 1) => apiClient.get<ApiResponse<TVshow>>('/search/tv' , {params: {query , page}}),
    getTopRateTV: (page: number = 1) => apiClient.get<ApiResponse<TVshow>>('/tv/top_rated' , {params: {page}}),
    getTVDetails: (id: number) => apiClient.get<TVshow>(`/tv/${id}`),
    getTrendingTV: () => apiClient.get<ApiResponse<TVshow>>(`/trending/tv/week`)
}

export const searchService = {
    multiSearch : (query: string , page: number) => apiClient.get<ApiResponse<multiType>>('/search/multi' , {params: {query , page}})
}