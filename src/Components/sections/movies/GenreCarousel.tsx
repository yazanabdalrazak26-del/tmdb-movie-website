import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useRef } from 'react';
import { Autoplay, Pagination , Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { GENRES } from '../../../constants/Genre';
import GenreCard from '../../common/GenreCard';
import type { Swiper as SwiperType } from 'swiper';



function MoviesGener() {

    const swiperRef = useRef<SwiperType | null>(null)

  return (
    <section className='mt-13 relative bg-dark-10 mb-30 pb-8'>

        <div className='flex justify-between items-center text-white ml-4 mr-4 p-2 mb-4'>

            <h3 className='text-4xl'>Geners</h3>

            <div className='flex items-center gap-5 w-fit z-20 '>
                <button onClick={() => swiperRef.current?.slidePrev()} className="popularMovie-prev bg-black/50 border border-gray-800 text-white p-2 flex items-center justify-center w-8 h-8 cursor-pointer">
                    <FontAwesomeIcon icon={faArrowLeft}/>
                </button>
                <button onClick={() => swiperRef.current?.slideNext()} className="popularMovie-next bg-black/50 border border-gray-800 text-white p-2 flex items-center justify-center w-8 h-8 cursor-pointer ">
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
                nextEl: '.popularMovie-next',
                prevEl: '.popularMovie-prev',
            }}
            modules={[Pagination , Autoplay , Navigation]}

            >

            {GENRES.map(item => (
                <SwiperSlide key={item.id} className='relative '>
                    <div className='hover:-translate-y-2 transition-transform duration-200'>
                        <GenreCard genre={item} />
                    </div>
                    
                </SwiperSlide>
                
            ))}
            
        </Swiper>
    </section>
  )
}

export default MoviesGener