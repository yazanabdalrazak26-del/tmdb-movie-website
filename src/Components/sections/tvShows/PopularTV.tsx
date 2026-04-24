
import { usePopularTV } from '../../../hooks/TVShows/usePopularTV';
import MediaSection from '../../media/MediaSection';


function PopularTV() {

    const {data , error , isLoading , refetch} = usePopularTV(1)

    return (
        <section className='mt-13 relative bg-dark-10 mb-30 30 pb-4'>
        <MediaSection 
            title='Popular TV shows'
            error={error?.message as string}
            data={data?.results}
            refetch={refetch}
            isLoading={isLoading}
        />
        </section>
    )
}

export default PopularTV