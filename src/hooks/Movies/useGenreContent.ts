import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { movieService, TVService } from "../../api/endPoints"


// const fetchData = async (with_genres: number , page: number) =>{
//     try{
//         const resposne = await movieService.getMovieGener(with_genres= with_genres , page= page);
//         return resposne.data
//     }
//     catch(e){
//         throw new Error(`HTTP error! ${e}`)
//     }
// }


const fetchData = async (with_genres: number , page: number) =>{
    try{
        const [moviesRes , tvRes] = await Promise.all([
            movieService.getMovieGener(with_genres , page),
            TVService.getTVGener(with_genres , page)
        ])

        

        return{
            results: [...moviesRes.data.results , ...tvRes.data.results],
            page: moviesRes.data.page,
            total_pages: Math.max(moviesRes.data.total_pages , tvRes.data.total_pages)
        }
    }
    catch(e){
        throw new Error(`HTTP error! ${e}`)
    }
}

export const useGenreContent = (with_genres: number ) =>{

    return useInfiniteQuery({
        queryKey:['movies-gener' , with_genres],
        queryFn: ({pageParam = 1}) => fetchData(with_genres , pageParam),
        getNextPageParam: (lastPage) => {
            if(lastPage.page <lastPage.total_pages){
                return lastPage.page + 1;
            }
            return undefined;
        },
        gcTime: 20 * 60 * 1000,
        staleTime: 15 * 60 * 100,
        initialPageParam: 1,
    })
}