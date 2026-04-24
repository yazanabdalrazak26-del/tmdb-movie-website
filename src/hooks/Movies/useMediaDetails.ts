import { useQuery } from "@tanstack/react-query"
import { movieService, TVService } from "../../api/endPoints"
import type { Genre, Movie, TVshow } from "../../api/types";



export const useMediaDetails = (id: number , mediaType : string)  =>{

    const isMovie = mediaType === 'movies';
    const isTv = mediaType === 'tv';

    const shouldFetch = (isMovie || isTv) && !!id


    const queryFn = async () =>{
        if(isMovie){
            const res = await movieService.getMovieDetails(id);
            return res.data as Movie;
        }
        else{
            const res = await TVService.getTVDetails(id);
            return res.data as TVshow;
        }
    }

    return useQuery({
        queryKey: ['movies-details' , mediaType , id],
        queryFn: () => queryFn(),
        staleTime: 10 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        enabled: shouldFetch
    })

}