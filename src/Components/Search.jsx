import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { FaSearch } from "react-icons/fa";



export default function Search() {
  const [userInput, setUserInput] = useState("")

  const navigate = useNavigate()

  //console.log(userInput)
  return (
    <div
      className='flex flex-col gap-x-5 gap-y-4 max-w-110 lg:max-w-full justify-center items-center'
    >
      <p
                className='text-2xl lg:text-3xl font-medium text-left
                bg-linear-to-r from-orange-200  to-amber-50 bg-clip-text text-transparent'
                >Search for coins</p>
      <div
      className='flex flex-wrap gap-x-1 gap-y-4 w-full justify-center'
      >
      <input
        className='bg-gray-800 grow max-w-90 text-slate-50 placeholder:text-gray-200  rounded-3xl py-2 px-2 text-xl font-medium shadow-blue-50
              focus:outline-none focus:ring-2 focus:ring-amber-500  transition-all duration-200'
        type="text"
        placeholder= " Search"
        onChange={(e) => (setUserInput(e.target.value))}
      />
      <button
        className='text-black font-medium rounded-full px-4 text-lg py-1 bg-white'
        onClick={() =>userInput==="" ? navigate(`/search`) : navigate(`/search/${userInput}`)}
      >
        <FaSearch />
      </button>
      </div>
    </div>
  )
}
