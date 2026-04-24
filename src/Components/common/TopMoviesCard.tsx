import React from 'react'
import { SwiperSlide } from 'swiper/react'
import type { Movie } from '../../../../api/types'

function TopMoviesCard({item} : {item : Movie}) {

  const image = `https://image.tmdb.org/t/p/w1280${item?.backdrop_path}`;

    
  return (
    
    
    <div className='relative w-full h-full'>
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url(${image})`}}></div> 
        <div className="absolute inset-x-0 bottom-0 h-100 bg-gradient-to-b from-transparent to-black">
          <div className='absolute -bottom-10 left-1/2 -translate-1/2'>
            <h1 className='text-4xl text-center mb-4 text-white'>{item.title}</h1>
            <p className=' text-white text-center'>{item.overview}</p>
          </div>
        </div>
    </div> 

    
    
  )
}

export default TopMoviesCard