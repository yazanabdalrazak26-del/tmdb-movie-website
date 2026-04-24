import { useQuery } from "@tanstack/react-query"
import { TVService } from "../../api/endPoints"



export const useTVTrending = () =>{
    return useQuery({
        queryKey:['trending-tv'],
        queryFn:() => TVService.getTrendingTV().then(res => res.data),
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000
    })
}