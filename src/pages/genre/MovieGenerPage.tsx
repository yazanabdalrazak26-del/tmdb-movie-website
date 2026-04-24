import { useParams } from "react-router-dom"
import { useGenreContent } from "../../hooks/Movies/useGenreContent"
import MediasLits from "../../Components/common/MediasList";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { GENRES } from "../../constants/Genre";
import type { Movie, multiType, TVshow } from "../../api/types";




function MovieGenerPage() {

    const {movieId} = useParams()

    const {data , isLoading , error , refetch , hasNextPage , isFetchingNextPage , fetchNextPage} = useGenreContent(Number(movieId));

    const {ref , inView} = useInView();

    useEffect(() =>{
        if(inView && hasNextPage && !isFetchingNextPage){
            fetchNextPage()
        }
    } , [inView , hasNextPage , isFetchingNextPage])

    const allResults = data?.pages?.flatMap(item => item.results)

    const MovieGener = GENRES.find(item => item.id === Number(movieId))?.title || "Unknown";

    if(isLoading){
        return <div className="">Loading...</div>
    }

    if(error){
        return(
            <div>
                <p>{error.message}</p>
                <button type="button" onClick={() => refetch()}>Restart</button>
            </div>
        )
    }

  return (
    <div className="flex flex-col bg-dark-30">
        
        <h1 className="text-5xl self-center justify-center m-7 font-semibold text-gray-200">{MovieGener} Genre</h1>
            
        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 p-2 '>
            {allResults?.map((item , index) =>(
                <MediasLits media={item as multiType} key={index}/>
            ))}


            <div ref={ref}>
                {isFetchingNextPage && <div className='text-white'>Loading more...</div>}
            </div>
        </div>
        
    </div>
  )
}

export default MovieGenerPage