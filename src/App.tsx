

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Test from './test'

import Home from "./pages/Home/Home";
import MovieGenerPage from "./pages/genre/MovieGenerPage";
import MediaPage from "./pages/media/MediaPage";
import Search from "./Components/sections/search/Search";




const router = createBrowserRouter([
  {
    path:'/',
    element: <Home/>
  },

  {
    path:'/movies-geners/:movieId',
    element: <MovieGenerPage/>
  },

  {
    path:'/:mediaType/:mediaId',
    element: <MediaPage/>
  },

  {
    path: '/:mediaType/:mediaId',
    element: <MediaPage/>
  },

  {
    path: '/search',
    element: <Search/>
  }
  
])

function App() {

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
