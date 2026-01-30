import React from 'react'
import Search from '../Components/Search'

export default function SearchLayout() {
  return (
  <div
  className='text-xl bg-[#0b0f14] flex flex-col  items-center pt-10 pb-10 min-h-screen justify-center'
  >
    <div
    className='relative bottom-35 w-90'
    >
    <Search />
    </div>
    </div>
  )
}
