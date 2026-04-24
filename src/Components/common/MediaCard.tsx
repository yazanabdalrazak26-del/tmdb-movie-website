import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'
import type { Movie, TVshow } from '../../api/types'
import { isMovie } from '../../utils/typeGuards'


type MediaCardProps<T> = {
    media: T
}

// export function isMovie(item: Movie | TVshow): item is Movie{
//     return 'title' in item
// }

function MediaCard<T extends Movie | TVshow>({media} : MediaCardProps<T>) {
  return (
    <div className='h-80 flex justify-center items-center bg-dark-20'>

        <Link to={`/${isMovie(media) ? 'movies' : 'tv'}/${media.id}`} className='h-100 w-full flex justify-center items-center '>
            <div className='m-4 mb-8 h-[70%] w-full bg-cover bg-center' style={{backgroundImage: `url(https://image.tmdb.org/t/p/w500${media.poster_path})`}}>
            </div>
            
            <div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent flex items-end justify-center pb-5'>
                <div className='flex items-end justify-center text-xl text-white gap-2 bg-gradient-to-t from-black via-black/50 to-transparent w-full'>
                    <p className='text-center'>{isMovie(media) ? media.title : media.name}</p>
                    <FontAwesomeIcon className=' text-xl' icon={faArrowRight}/>
                </div>
                
            </div>

        </Link>
    </div>
  )
}

export default MediaCard