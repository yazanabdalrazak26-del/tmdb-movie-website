import { useQuery } from "@tanstack/react-query"
import { TVService } from "../../api/endPoints"


export const usePopularTV = (page : number) =>{
    return useQuery({
        queryKey:['popular-TV'],
        queryFn: () => TVService.getPopularTV(page).then(res => res.data),
        staleTime: 15 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })
}