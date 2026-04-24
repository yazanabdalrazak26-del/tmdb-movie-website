
import { Autoplay, Pagination , Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useMovies } from '../../../hooks/Movies/useMovies';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import TopMoviesCard from '../../common/TopMoviesCard';
import { useRef } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';           
import 'swiper/css/pagination';
import 'swiper/css/navigation';




function TopMovies() {

  const {isLoading , movies , refetch , error} = useMovies(1);

  
  const swiperRef = useRef<SwiperType | null>(null)

  if(isLoading){
    return <div className='text-white'>Loading...</div>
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
    <section className='bg-red-400 h-[90vh] overflow-hidden'>
        <Swiper 

          onSwiper={(swiper) => {swiperRef.current = swiper}}
          
          slidesPerView={1} 
          className='h-full w-full'
          pagination={false}
          navigation={{
            nextEl: '.custom-next',
            prevEl: '.custom-prev',
          }}
          modules={[Pagination , Autoplay , Navigation]}

          autoplay={{
            delay:5000,
            disableOnInteraction:false,
          }} 
          
          observer={true} 
          observeParents={true}
          
          loop={true}>
            
          {movies?.map((item) =>(
            <SwiperSlide key={item.id} className="w-full h-full">
              <TopMoviesCard item={item}/>
            </SwiperSlide>
          ))}

          <button onClick={() => swiperRef.current?.slidePrev()} className="custom-prev absolute left-4 bottom-0 -translate-y-1/2 z-10 bg-black/50 border-gray-800 border text-white p-2 flex items-center justify-center w-8 h-8 cursor-pointer">
            <FontAwesomeIcon  icon={faArrowLeft}/>
          </button>
          <button onClick={() => swiperRef.current?.slideNext()} className="custom-next absolute right-4 bottom-0 -translate-y-1/2 z-10 bg-black/50 border-gray-800 border text-white p-2 flex items-center justify-center w-8 h-8 cursor-pointer ">
            <FontAwesomeIcon  icon={faArrowRight}/>
          </button>

          
        </Swiper>
        
          
    </section>
  )
}

export default TopMovies