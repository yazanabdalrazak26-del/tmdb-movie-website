import type { Movie, multiType, TVshow } from "../api/types";




export function isMovie(item: Movie | TVshow | multiType): item is Movie{
    return 'title' in item
}

export function isMovie_Date(item: multiType): Date {
    const dateStr = item.media_type === 'movie' ? item.release_date : item.first_air_date;
    return new Date(dateStr || 0);
}

export function isMovie_Media(item: Movie | TVshow | undefined): item is Movie {
    if(!item) return false;
    return 'title' in item
}