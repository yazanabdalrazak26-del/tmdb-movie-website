import { useParams } from "react-router-dom"
import { useMediaDetails } from "../../hooks/Movies/useMediaDetails";

import { useEffect } from "react";
import { isMovie_Media } from "../../utils/typeGuards";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faStar, faStopwatch } from "@fortawesome/free-solid-svg-icons";




const getTime = (time : number) =>{
    if(!time){
        return 0;
    }

    const newTime = time/60
    const hours = Math.floor(newTime);
    const minutes = Math.round((newTime - hours) * 60)

    if(hours === 0) return `${minutes}m`;
    if(minutes === 0) return `${hours}h`;
    return `${hours}h ${minutes}m`
}

function MediaPage() {

    const {mediaId , mediaType } = useParams();

    if (mediaType !== 'movies' && mediaType !== 'tv') {
        return <div>Invalid media type. Use /movies/:id or /tv/:id</div>;
    }
    
    const {isLoading , error , refetch , data} = useMediaDetails(Number(mediaId) , mediaType)

    useEffect(() =>{
        console.log(data)
    } , [data])

    if(isLoading){
        return <div>Loaidng...</div>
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
    <section className="bg-dark-20 h-screen w-screen flex flex-col items-center justify-center text-white">

        <div className="bg-dark-30 w-[80%] flex rounded-xl overflow-hidden">

            <div className="flex-1 m-3 rounded-xl overflow-hidden h-150 w-full bg-red-600">
                <img src={`https://image.tmdb.org/t/p/w780${data?.poster_path}`} className="w-full h-full object-center object-cover"  alt="" />
            </div>


            <div className="flex-2 ml-6 flex flex-col">

                <h1 className="text-7xl pt-5 font-semibold">{isMovie_Media(data) ? data?.title : data?.name}</h1>

                <ul className="flex gap-3 mt-6 mb-4">
                    {data?.genres?.map(item => (
                        <li key={item.id} className="bg-dark-50 p-1 pl-2 pr-2 rounded-lg">{item.name}</li>
                    ))}
                </ul>

                <ul className="flex gap-3 mt-6 mb-4">
                    <li className="bg-dark-50 p-1 pl-2 pr-2 rounded-lg"><FontAwesomeIcon className="mr-2 text-yellow-500" icon={faStar}/>{data?.vote_average.toFixed(1)}</li>

                    <li className="bg-dark-50 p-1 pl-2 pr-2 rounded-lg"><FontAwesomeIcon className="mr-2 text-green-600" icon={faStopwatch}/>{isMovie_Media(data) ? getTime(data?.runtime as number) : 'N/A'}</li>
                </ul>

                <p className="w-[90%] text-gray-300">{data?.overview}</p>

                    <h3 className="text-lg font-semibold text-white mb-3 mt-5">Production Companies</h3>
                    <div className="flex flex-wrap gap-4">
                        {data?.production_companies?.map((item) => (
                            <div key={item.id} className="flex flex-col items-center gap-1 bg-dark-50 rounded-lg p-1 min-w-[100px] pb-2">
                                {item.logo_path ? (
                                    <img 
                                        src={`https://image.tmdb.org/t/p/w92${item.logo_path}`}
                                        className="w-8 h-8 object-contain mb-2"
                                        alt={item.name}
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                        }}
                                    />
                                ) : (
                                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-gray-400">
                                        🏢
                                    </div>
                                )}
                                <span className="text-white text-sm font-medium text-center">{item.name}</span>
                                <span className="text-gray-400 text-xs">{item.origin_country}</span>
                            </div>
                        ))}
                    </div>
                
 
                <button type='button' className="self-end justify-self-end m-4 mr-7 p-2 pl-4 rounded-lg flex items-center gap-4 border-2 border-gray-800 cursor-pointer">Watch List<FontAwesomeIcon className="text-md text-gray-400" icon={faPlus}/></button>
            </div>
        </div>


    </section>
  )
}

export default MediaPage