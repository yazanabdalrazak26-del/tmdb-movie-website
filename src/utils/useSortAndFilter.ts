import { useMemo } from "react";

import { isMovie_Date } from "./typeGuards";
import type { multiType } from "../api/types";


type FilterAndSortProps = {
    media: multiType[];
    sortBy: string;
    filterBy : string;
}



const Filter = (media : multiType[] , filterBy : string) =>{
    
    switch(filterBy){
        case 'all':
            return media;
        case 'movie':
            return media.filter(item => item.media_type === 'movie')
        case 'tv':
            return media.filter(item => item.media_type === 'tv');
        default:
            return media;
    }
}

const Sort = (media: multiType[] , sortBy: string) =>{

    const originalMedia = [...media]

    switch(sortBy){
        case 'default':
            return originalMedia;
        case 'rating':
            return originalMedia.sort((a , b) => b.vote_average - a.vote_average)
        case 'newest': 
            return originalMedia.sort((a , b) => (isMovie_Date(b).getTime() - isMovie_Date(a).getTime() ))
        case 'oldest': 
            return originalMedia.sort((a , b) => (isMovie_Date(a).getTime() - isMovie_Date(b).getTime() ))
        default:
            return originalMedia
    }
}


export const useSortAndFilter = ({media , filterBy , sortBy} : FilterAndSortProps) : multiType[] =>{

    return useMemo(() =>{
        if(!media.length) return[];

        const filter = Filter(media , filterBy);
        const sort = Sort(filter , sortBy);

        return sort;

    } , [media , filterBy , sortBy])
    



}