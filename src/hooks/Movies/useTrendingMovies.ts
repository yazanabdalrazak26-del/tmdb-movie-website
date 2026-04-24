import { useQuery } from "@tanstack/react-query"
import { movieService } from "../../api/endPoints"


export const useTrendingMovies = () =>{
    return useQuery({
        queryKey: ['trending-movies'],
        queryFn: () => movieService.getTrendingMovies().then(res => res.data),
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000
    })
}