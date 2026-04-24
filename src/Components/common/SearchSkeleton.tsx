
import React from 'react'

function SearchSkeleton() {

  return (
    <>
        {Array(12).fill(null).map((_,index) =>(
            <div key={index} className='flex flex-col gap-2 bg-dark-50 h-110 p-3 rounded-xl animate-pulse'>
                <div className='h-[70%] w-full bg-dark-70 rounded-lg'></div>
                <div className='h-4 bg-dark-70 rounded w-3/4 mt-2'></div>
                <div className='h-3 bg-dark-70 rounded w-1/2'></div>
            </div>
        ))}
    </>
  )
}

export default SearchSkeleton