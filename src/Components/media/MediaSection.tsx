import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useRef } from 'react';
import { Autoplay, Pagination , Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// import { usePopularTV } from '../../../hooks/TVShows/usePopularTV';
// import PopluarTVCard from './PopluarTVCard';
// import Skeleton from '../../skeletoneLoading/Skeleton';
import type { Swiper as SwiperType } from 'swiper';
import SkeletonCard from '../common/SkeletonCard'
import type { Movie, TVshow } from '../../api/types';
import MediaCard from '../common/MediaCard';

type MediaSectionProps<T> = {
    title: string;
    error: string;
    isLoading: boolean;
    data: T[] | undefined;  
    refetch: () => void
}


function MediaSection <T extends Movie | TVshow>({title , error , isLoading , data , refetch} : MediaSectionProps<T>) {

    const swiperRef = useRef<SwiperType | null>(null)

    if(error){
        return(
            <div>
                <p>{error}</p>
                <button type="button" onClick={() => refetch()}>Restart</button>
            </div>
        )
    }

  return (
    <section className='mt-13 relative bg-dark-10 mb-30 pb-8'>

        <div className='flex justify-between items-center text-white ml-4 mr-4 p-2 mb-4'>

            <h3 className='text-4xl'>{title}</h3>

            <div className='flex items-center gap-5 w-fit z-20 '>
                <button onClick={() => swiperRef.current?.slidePrev()} className="popular-prev bg-black/50 border border-gray-800 text-white p-2 flex items-center justify-center w-8 h-8 cursor-pointer">
                    <FontAwesomeIcon icon={faArrowLeft}/>
                </button>
                <button onClick={() => swiperRef.current?.slideNext()} className="popular-next bg-black/50 border border-gray-800 text-white p-2 flex items-center justify-center w-8 h-8 cursor-pointer ">
                    <FontAwesomeIcon icon={faArrowRight}/>
                </button>
            </div>
            
        </div>

        <Swiper
            onSwiper={(swiper) => swiperRef.current = swiper}
            slidesPerView={5}
            spaceBetween={15}
            pagination={false}
            navigation={{
                nextEl: '.popular-next',
                prevEl: '.popular-prev',
            }}
            modules={[Pagination , Autoplay , Navigation]}
            >

            {isLoading ? 
            
            Array(20).fill(null).map((_,index) =>(
                <SwiperSlide key={index}>
                  <SkeletonCard/>
                </SwiperSlide>
          
            )) :
            
            data?.map(item => (
                <SwiperSlide key={item.id} className='relative '>
                    <div className='hover:-translate-y-2 transition-transform duration-200'>
                        <MediaCard media={item} />
                    </div>
                </SwiperSlide>
                
            ))}
            
        </Swiper>
    </section>
  )
}

export default MediaSection