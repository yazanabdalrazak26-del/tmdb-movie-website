import React from 'react'

type props = {
    onChangeFilter: (value: string) => void;
    onChangeSort: (value: string) => void
}

function FilterAndSortCard({onChangeFilter , onChangeSort} : props) {
    
  return (
    <div className='flex gap-4 self-center justify-self-center'>
        <select onChange={(e) => onChangeFilter(e.target.value)} className=' rounded-md pl-2 pr-1 p-1 bg-dark-50 text-white shadow-[0_0_4px_black] mb-2 outline-0'>
            <option className='bg-dark-50 ' value="all">all</option>
            <option className='bg-dark-50 ' value="movie">movie</option>
            <option className='bg-dark-50 ' value="tv">tv</option>
        </select>

        <select onChange={(e) => onChangeSort(e.target.value)} className=' rounded-md pl-2 pr-1 p-1 bg-dark-50 text-white shadow-[0_0_4px_black] mb-2 outline-0'>
            <option className='bg-dark-50 ' value="default">default</option>
            <option className='bg-dark-50 ' value="rating">rating</option>
            <option className='bg-dark-50 ' value="newest">newest</option>
            <option className='bg-dark-50 ' value="oldest">oldest</option>
        </select>
    </div>
  )
}

export default FilterAndSortCard