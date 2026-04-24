
import {useEffect, useMemo, useState } from 'react'
import { useInfiniteSearch } from '../../../hooks/Search/useInfinteSearch'
import { useInView } from "react-intersection-observer";
import SearchInput from './SearchInput';
import SearchSkeleton from '../../common/SearchSkeleton';
import { useSortAndFilter } from '../../../utils/useSortAndFilter';
import MediasLits from '../../common/MediasList';
import FilterAndSortCard from '../../common/FilterAndSortCard';



function Search() {

    const [searchTerm , setSearchTerm] = useState('marvel')
    const {ref , inView} = useInView()
    const [filterBy , setFilterBy] = useState('all');
    const [sortBy , setSortBy] = useState('default')


    const {data , isLoading , error , refetch , fetchNextPage , hasNextPage , isFetchingNextPage} = useInfiniteSearch(searchTerm)

    useEffect(() =>{
        if(inView && !isFetchingNextPage && hasNextPage){
            fetchNextPage()
        }
    } , [hasNextPage , inView , isFetchingNextPage])


    const allResults = useMemo(() => {
       return(
        data?.pages.flatMap(page => 
        page.results.filter(item => item.media_type !== 'person')) || [])
    } , [data?.pages]) 


    const sortResults = useSortAndFilter({media: allResults , filterBy ,sortBy});

    useEffect(() => {
        console.log(allResults)
    } ,[allResults])

    
    if(error){
        return(
            <div>
                <p>{error.message}</p>
                <button type="button" onClick={() => refetch()}>Restart</button>
            </div>
        )
    }

  return (
    <section className='flex flex-col h-screen pt-3 bg-dark-30'>

    <SearchInput onChange = {setSearchTerm} isLoading = {isLoading}/>
    <FilterAndSortCard onChangeFilter ={setFilterBy} onChangeSort ={setSortBy}/>
        
    

    

    <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 p-2 bg-dark-30'>
        {isLoading ? <SearchSkeleton/> :
            sortResults?.map((item , index) =>(
                <MediasLits media={item} key={index}/>
            ))
        }

        <div ref={ref}>
            {isFetchingNextPage && <div className='text-white'>Loading more...</div>}
        </div>
    </div>

        
    </section>
  )
}

export default Search