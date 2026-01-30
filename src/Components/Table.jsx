import { useNavigate } from "react-router-dom"
import { useContext } from "react"
import { FavoriteContext } from "../App"
import Thumbs from "./Thumbs"


export default function Table({ trending }) {

  const {idSet,handleFavorites} = useContext(FavoriteContext)
  const navigate = useNavigate()
  return (
    <div className="w-full overflow-x-auto sm:px-5 md:px-10 lg:px-20 xl:px-30 bg-[#0b0f14]">
      <table className="w-full min-w-200 text-left text-sm text-gray-100">

        {/* Table Header */}
        <thead className="bg-linear-to-r from-amber-300 via-amber-500 to-amber-500 text-xs uppercase font-medium sticky top-0">
          <tr>
            <th className="px-6 py-4">Fav</th>
            <th className="px-6 py-4">#</th>
            <th className="px-6 py-4">Coin</th>
            <th className="px-6 py-4 text-right">Price</th>
            <th className="px-6 py-4 text-right">24h</th>
            <th className="px-6 py-4 text-right">Mkt Cap</th>
            <th className="px-6 py-4 text-right">Total volume</th>

            <th className="px-6 py-4 text-right">Last 7 Days</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-gray-700 bg-[#131619]">
          {trending.map((coin) => (
            <tr
              key={coin.coin_id}
              className="hover:bg-indigo-950 transition-colors cursor-pointer"
            >
              <td
                className='text-xl px-6 py-5 whitespace-nowrap'
                onClick={() => handleFavorites({ id: coin.id, large: coin.large, name: coin.name, symbol: coin.symbol })}
              >
                {idSet.has(coin.id) ? <Thumbs on={true} /> : <Thumbs />}

              </td>

              
              {/* icon */}
              <td className="px-6 py-4 whitespace-nowrap">
                <img
                  className='min-w-5 max-w-8 rounded'
                  src={coin.small} alt="" />
              </td>

              {/* Name & Logo */}
              <td className="px-6 py-4 whitespace-nowrap flex items-center gap-3"
              onClick={()=>navigate(`/${coin.id}`)}
              >
                

                <div
                  className='flex flex-col gap-y-2'>
                  <span className="font-bold text-white">{coin.name}</span>
                  <span className="text-sm font-bold text-gray-400">{coin.symbol}</span>
                </div>
              </td>

              {/* Price */}
              <td className="px-6 py-4 text-right whitespace-nowrap font-medium text-white">
                ${coin.data.price}
              </td>

              {/* 24h Change (Conditional Color) */}
              <td className={`px-6 py-4 text-right whitespace-nowrap ${coin.data.price_change_percentage_24h.inr > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {coin.data.price_change_percentage_24h.inr > 0 ? '▲' : '▼'} {Math.round((Math.abs(coin.data.price_change_percentage_24h.inr)) * 100) / 100}%
              </td>

              {/* Market Cap */}
              <td className="px-6 py-4 text-right whitespace-nowrap text-white">
                {coin.data.market_cap}
              </td>
              {/* Total volume */}
              <td className="px-6 py-4 text-right whitespace-nowrap text-white">
                {coin.data.total_volume}
              </td>


              {/* Sparkline Placeholder */}
              <td className="px-6 py-4 text-right">
                <div className="w-24 h-8 ml-auto ">
                  <img src={coin.data.sparkline} alt="" />
                </div>
              </td>
              
            </tr>
          ))}
        </tbody>
      </table>


    </div>
  )
}