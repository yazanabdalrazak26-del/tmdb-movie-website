import React from 'react'
import Header from '../../Components/Layout/Header'
import TopMovies from '../../Components/sections/movies/TopMovies'
import MoviesGener from '../../Components/sections/movies/GenreCarousel'
import Trending from '../../Components/sections/movies/Trending'
import PopularTV from '../../Components/sections/tvShows/PopularTV'
import TVTrending from '../../Components/sections/tvShows/TVTrending'
import Footer from '../../Components/Layout/Footer'

function Home() {
  return (
    <>
      <section className='bg-black'>
        <Header/>
        <TopMovies/>
        <MoviesGener/>
        <Trending/>
        <PopularTV/>
        <TVTrending/>
        <Footer/>
      </section>
    </>
  )
}


export default Home