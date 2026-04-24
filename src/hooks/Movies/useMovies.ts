import { movieService } from "../../api/endPoints"
import { useQuery } from "@tanstack/react-query";

const fetchMovies = async (page : number) =>{
    try{
        const response = await movieService.getPopularMovies(page)
        return response.data
    }
    catch(e){
        throw new Error(`HTTP error! ${e}`)
    }
}


export const useMovies = (page : number) =>{

    const {
        data: movies,
        isLoading,
        error,
        refetch
    } = useQuery({
        queryKey: ['popular-movies' , page],
        queryFn: () => fetchMovies(page),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    })

    return{
        movies: movies?.results || [],
        isLoading,
        error,
        refetch
    }
}