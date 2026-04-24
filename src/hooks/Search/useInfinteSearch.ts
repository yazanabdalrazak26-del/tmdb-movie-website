import { useInfiniteQuery } from "@tanstack/react-query"
import { searchService } from "../../api/endPoints"

export const useInfiniteSearch = (query: string) =>{
    return useInfiniteQuery({
        queryKey: ['search-movies' , query],
        queryFn: ({pageParam = 1}) => searchService.multiSearch(query , pageParam).then(res => res.data) ,
        getNextPageParam: (lastPage) =>{
            if(lastPage.page < lastPage.total_pages){
                return lastPage.page + 1;
            }
            return undefined;
        },
        enabled: query.length > 2,
        initialPageParam: 1,
        
    })
}