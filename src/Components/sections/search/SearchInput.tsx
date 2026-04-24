import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'


type submitEvent = {
    onChange : (value: string) => void;
    isLoading : boolean
}

function SearchInput({onChange , isLoading} : submitEvent) {

    const [searchTerm , setSearchTerm] = useState('marvel')


    const handleSearch = (e:React.MouseEvent<HTMLButtonElement>) =>{
        e.preventDefault()

        if(searchTerm.trim()){
            onChange(searchTerm)
        }
    }

  return (
    <>
        <h1 className='flex self-center text-4xl text-white'>Search Movies & TV Shows</h1>
            <p className='flex self-center text-xl text-white m-4'>Find your favorite movies and TV shows</p>
            <form className='flex items-center justify-center self-center w-100 mb-3 gap-3'>
                <input type="text" value={searchTerm} className='w-[85%] h-full bg-dark-45 rounded-md p-2 pl-2 text-white outline-0 shadow-[0_0_4px_black]' onChange={(e) => setSearchTerm(e.target.value as string)}/>
                <button type="submit" className='cursor-pointer w-[15%] h-full bg-red-500 rounded-md text-xl' disabled={isLoading} onClick={handleSearch}><FontAwesomeIcon icon={faSearch}/></button>
        </form>
    </>
  )
}

export default SearchInput