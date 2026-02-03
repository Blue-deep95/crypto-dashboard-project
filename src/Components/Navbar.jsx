import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaHeart, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className='relative text-white bg-[#0b0f14] h-15 flex items-center justify-between px-4 sm:px-0'
    >
      <Link to={"/"} className='contents'>
        <h1
          className='font-semibold text-3xl lg:text-4xl bg-linear-to-r from-orange-500 via-amber-400 to-amber-100 bg-clip-text text-transparent hover:cursor-pointer sm:ms-7'
        >
          Solar
        </h1>
      </Link>

      {/* Mobile Toggle Button (Visible < sm, Hidden >= sm) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='text-orange-400 text-2xl sm:hidden focus:outline-none'
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Links Container */}
      <div
        className={`
          flex items-center gap-x-6 transition-all duration-300 ease-in-out
          ${isOpen ? 'flex-col absolute top-full left-0 w-full bg-[#0b0f14] py-5 z-50 border-t border-gray-800' : 'hidden'}
          sm:flex sm:flex-row sm:static sm:w-auto sm:bg-transparent sm:py-0 sm:border-none sm:visible
        `}
      >
        <Link
          to={`/search`}
          className='flex items-center gap-x-1 py-2 sm:py-0'
          onClick={() => setIsOpen(false)} // Close menu on click
        >
          <FaSearch className='text-orange-400 text-base' />
          <p className='text-lg bg-linear-to-r from-orange-400 via-amber-300 to-amber-100 bg-clip-text text-transparent'>
            Search
          </p>
        </Link>

        <Link
          to={`/favorite/`}
          className='flex items-center gap-x-1 py-2 sm:py-0 sm:me-5'
          onClick={() => setIsOpen(false)} // Close menu on click
        >
          <FaHeart className='text-red-500 text-base' />
          <p className='text-lg bg-linear-to-r from-orange-400 via-amber-300 to-amber-100 bg-clip-text text-transparent'>
            Favorites
          </p>
        </Link>
      </div>
    </nav>
  )
}