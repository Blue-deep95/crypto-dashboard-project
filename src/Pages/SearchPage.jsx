import React, { useState } from 'react'
import { useEffect,useContext } from 'react'
import Search from '../Components/Search'
import { useParams,useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import FinalList from '../Components/FinalList'
import Thumbs from "../Components/Thumbs"
import { FavoriteContext } from '../App'

export default function SearchPage() {
  // Normal state,params,navigate,page
  const [queryData, setQueryData] = useState([])
  
  const [isLoading, setIsLoading] = useState(true)
  const [searchParams,setSearchParams] = useSearchParams()
  const params = useParams()
  const navigate = useNavigate()

  // use Context

  const{idSet,handleFavorites} = useContext(FavoriteContext)
  
  // Pagination variables
  // the current page is what is in the url or if there is none we set it as 1
  const currentPage = Number(searchParams.get("page")) || 1

  const itemsPerPage = 8
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = queryData.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(queryData.length / itemsPerPage)

  useEffect(() => {
    setIsLoading(true)

    const apiKey = import.meta.env.VITE_CG_API_KEY;
    const options = { method: 'GET', headers: { 'x-cg-api-key': apiKey } };
    fetch(`https://api.coingecko.com/api/v3/search?query=${params.query}`, options)
      .then(res => res.json())
      .then(res => {
        setQueryData(res.coins)
        setIsLoading(false)
      })
      .catch(err => console.error(err));
  }, [params.query])

  // function to handle page changes
  function handlePageChange(pageNumber) {
    setSearchParams({page:pageNumber})
  }





  const renderSearches = currentItems.map((item) => (
    <div key={item.id}
      className='text-white bg-[#131619] flex flex-col max-w-50 min-w-[300px]  gap-y-5 justify-evenly p-2 rounded-xl
        transition-transform duration-300 hover:scale-105  items-center '

    >
      <img src={item.large}
        className='float-left w-40 rounded-lg'
        onClick={() => (navigate(`/${item.id}`))}
        alt="" />

      <div
        className='flex  flex-col gap-y-3 gap-x-5 items-center justify-center'
      >
        <h2
          className='font-semibold text-xl text-center w-full wrap-break-word'
          onClick={() => (navigate(`/${item.id}`))}
        >
          {item.name}
        </h2>
        <h4
          className='text-sm text-black font-semibold bg-gray-200 rounded-xl px-2'
        >
          {item.symbol}</h4>
      </div>
      <div
        className='text-2xl'
        onClick={() => handleFavorites({ id: item.id, large: item.large, name: item.name, symbol: item.symbol })}
      >
        {idSet.has(item.id) ? <Thumbs on={true} /> : <Thumbs />}

      </div>

      <p
        className='bg-linear-to-r from-amber-200 via-amber-400  to-orange-400 text-black font-semibold w-fit px-3 rounded-2xl text-base mt-auto'
      >
        Rank:#{item.market_cap_rank}

      </p>

    </div>
  ))

  const renderButtons = (< div className="flex justify-center items-center py-4 bg-[#131619] gap-2" >
    <button
      onClick={() => handlePageChange(currentPage - 1)}
      disabled={currentPage === 1}
      className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${currentPage === 1
        ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
        : 'bg-gray-700 text-white hover:bg-amber-500 hover:text-black'
        }`}
    >
      Prev
    </button>

    {
      [...Array(totalPages)].map((_, index) => (
        <button
          key={index + 1}
          onClick={() => handlePageChange(index + 1)}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${currentPage === index + 1
            ? 'bg-amber-500 text-black'
            : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
        >
          {index + 1}
        </button>
      ))
    }

    <button
      onClick={() => handlePageChange(currentPage + 1)}
      disabled={currentPage === totalPages}
      className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${currentPage === totalPages
        ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
        : 'bg-gray-700 text-white hover:bg-amber-500 hover:text-black'
        }`}
    >
      Next
    </button>
  </div >

  )





  return (
    <div
      className='text-xl bg-[#0b0f14] flex flex-col gap-y-15 items-center pt-10 pb-10 min-h-screen'
    >
      <Search />
      <h1
        className=' text-3xl font-semibold
      bg-linear-to-r text-left from-orange-200 via-amber-300 to-amber-50 bg-clip-text text-transparent'
      >
        {`Showing results for ${params.query}`}
      </h1>
      <div
        className='grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 p-2 gap-y-7 gap-x-10 min-w-[300px]'
      >

        <FinalList isLoading={isLoading} queryData={queryData} renderSearches={renderSearches} />

      </div>

      {isLoading ? null : renderButtons}
    </div>
  )
}
