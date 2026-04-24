import { Link } from "react-router-dom"

function Header() {
  return (
    <header className=' w-full h-20 flex items-center p-2 pl-4'>
      <h2 className='text-3xl text-white'>Movies</h2>

      <ul className="bg-dark-20 m-auto flex justify-between items-center gap-5 w-1/4 rounded-xl pl-6 p-2 pr-6">
        <li className="text-center p-1 pl-4 pr-4 rounded-md text-gray-400 cursor-pointer hover:bg-dark-40 duration-500 "><Link to={'/search'}>Search</Link></li>
        <li className="text-center p-1 pl-4 pr-4 rounded-md text-gray-400 cursor-pointer hover:bg-dark-40 duration-500 ">Info & Help</li>
        <li className="text-center p-1 pl-4 pr-4 rounded-md text-gray-400 cursor-pointer hover:bg-dark-40 duration-500 ">Setting</li>
      </ul>
    </header>
  )
}

export default Header