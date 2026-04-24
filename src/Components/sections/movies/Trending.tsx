
import { useTrendingMovies } from '../../../hooks/Movies/useTrendingMovies';

import MediaSection from '../../media/MediaSection'

function Trending() {

  const {isLoading , refetch , error , data} = useTrendingMovies()


  return (
    <section className='mt-13 relative bg-dark-10 mb-30 30 pb-4'>
      <MediaSection 
        title='Trending Movies'
        error={error?.message as string}
        data={data?.results}
        refetch={refetch}
        isLoading={isLoading}
      />
    </section>
  )
}

export default Trending