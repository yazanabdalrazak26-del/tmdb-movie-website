export type Movie = {
    id: number;
    title: string;
    overview: string;
    poster_path: string;
    backdrop_path: string; 
    release_date: string;
    runtime?: number;
    vote_average: number;
    production_companies: Companies[]
    genres?: Genre[];
}

export type Companies = {
    id: number;
    logo_path: string;
    name: string;
    origin_country: string
}

export type TVshow ={
    id: number;
    name: string;
    first_air_date: string;
    number_of_episodes: number;
    number_of_seasons: number;
    overview: string;
    poster_path: string;
    backdrop_path: string;
    vote_average: number;
    last_air_date: string;
    episode_run_time: number[];
    production_companies: Companies[]
    genres?: Genre[];
}

export type Genre = {
    id: number;
    name: string;
}

export type ApiResponse<T> = {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}

export type GenersType = {
    title: string;
    img: string;
    id: number
}

// export type multiType = {
//     id: number;
//     title?: string;
//     name?: string;
//     overview: string;
//     media_type: 'person' | 'movie' | 'tv';
//     poster_path: string;
//     backdrop_path: string;
//     vote_average: number;
//     release_date: string;
//     first_air_date: string;
// }


export type SearchResult = Movie | TVshow;

export type multiType = SearchResult &{
    media_type: 'person' | 'movie' | 'tv';
    release_date?: string;
    first_air_date?: string;
};