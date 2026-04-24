
import { useTVTrending } from '../../../hooks/TVShows/useTVTrending';
import MediaSection from '../../media/MediaSection';

function TVTrending() {

  const {isLoading , refetch , error , data} = useTVTrending()

  return (
    <section className='mt-13 relative bg-dark-10 mb-30 30 pb-4'>
    <MediaSection 
        title='Trending TV Shows'
        error={error?.message as string}
        data={data?.results}
        refetch={refetch}
        isLoading={isLoading}
    />
    </section>
  )
}

export default TVTrending