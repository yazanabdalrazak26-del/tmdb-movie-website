
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar, faFilm, faStar, faTv } from '@fortawesome/free-solid-svg-icons'
import type { Movie, multiType, TVshow } from '../../api/types'
import { isMovie, isMovie_Media } from '../../utils/typeGuards'


const VoteColors: Record<string , string> ={
    low: 'bg-red-600',
    medium: 'bg-orange-600',
    high: 'bg-green-600',
}

const VoteColor = (vote : number) =>{
    if(vote <=3) return VoteColors.low
    else if(vote <=6) return VoteColors.medium
    else return VoteColors.high
}


function MediasLits({media} : {media : multiType}) {
    
  return (
    <div key={media.id} className="flex flex-col gap-2 bg-dark-50 h-110 p-3 rounded-xl cursor-pointer">
        <div className='aspect-[2/3] w-full '>
            <img 
                src={`https://image.tmdb.org/t/p/w780${media.poster_path}`}
                className='w-full h-full object-center object-cover hover:scale-103 transition-transform duration-300'
                loading='lazy'
                onError={(e) =>{
                    (e.target as HTMLImageElement).src = 'https://placehold.co/250x350?text=No+Image'
                }} />
        </div>

        <div className='flex justify-between flex-col gap-2 h-[20%] '>
            <div className='min-w-0 '>
                <h3 className='line-clamp-2 text-md font-semibold text-white'>
                    {isMovie(media) ? media.title : media.name}
                </h3>
                
            </div>
            
            <div className='flex flex-row items-center justify-between mb-1 font-semibold text-gray-300'>
                <p className={`flex items-center justify-center gap-1 p-1 pl-2 pr-2 rounded-md ${VoteColor(media?.vote_average)}`}>{media.vote_average?.toFixed(1) || "N/A"} <FontAwesomeIcon icon={faStar} className='text-yellow-400'/></p>
                <p className='flex items-center justify-center  gap-1 p-1'>{(isMovie(media) ? media.release_date?.slice(0,4) : media.first_air_date?.slice(0,4)) || "N/A"} <FontAwesomeIcon icon={faCalendar} className='text-yellow-400'/></p>
                <p className="flex items-center justify-center p-1 text-yellow-400 text-xl">{isMovie(media) ? <FontAwesomeIcon icon={faFilm}/> : <FontAwesomeIcon icon={faTv}/>}</p>
            </div>
        </div>         
    </div>
  )
}

export default MediasLits