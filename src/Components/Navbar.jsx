import React from 'react'
import { Link } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";


export default function Navbar() {
 
  return (
    <nav 
    className='text-white bg-[#0b0f14] h-15 flex items-center justify-between'>
      <Link to={"/"}
      className='contents'
      >
            <h1 
    className='font-semibold text-4xl  bg-linear-to-r from-orange-500 via-amber-400 to-amber-100 bg-clip-text 
    text-transparent hover:cursor-pointer ms-7'
            >Solar</h1>
            </Link>
      <div
      className='flex'
      >
        <Link to={`/search`}
        className='flex items-center gap-x-1'
        >
          <FaSearch 
          className='text-orange-400 text-base '
          />
          <p
          className='me-5 text-lg bg-linear-to-r from-orange-400 via-amber-300 to-amber-100 bg-clip-text text-transparent'
          >
            Search
          </p>
          </Link>
          
          <Link to={`/favorite/`}
        className='flex items-center gap-x-1'
          
          >

          <FaHeart
          className='text-red-500 text-base'
          />
          <p
          className='me-5 text-lg bg-linear-to-r from-orange-400 via-amber-300 to-amber-100 bg-clip-text text-transparent'
          >
            Favorites
          </p>
          </Link>
      </div>

    </nav>
  )
}
