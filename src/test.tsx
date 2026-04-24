import React, { useEffect, useState } from 'react'
// import { MOVIE_GENRES } from './constens/Geners';

const apiKey = "ed6374c9bd3c4be94968d455bf99aaee"

function test() {
// GET /search/multi?query=batman&page=1
  const [data , setData] = useState([]);
  const [loading , setLoading] = useState(false)


  useEffect(() =>{
    
    const fetchFun = async () =>{
      try{
        setLoading(true)
        const response = await fetch(`https://api.themoviedb.org/3/search/multi?query=batman&api_key=${apiKey}&with_genres=28`)
        const data = await response.json()
        setData(data.results)
        console.log(data.results)
      } 

      catch(e){
        console.error(e)
      }

      finally{
        setLoading(false)
      }

    }
  
    fetchFun()
  } , [])

  


  return (
    <div>test</div>
  )
}

export default test