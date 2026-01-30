import React from 'react'
import { useState, useEffect } from 'react'

import Search  from '../Components/Search';
import Table from '../Components/Table';


export default function Trending() {
  const [trending, setTrending] = useState([])
  
 

  

  useEffect(()=>{
          const apiKey = import.meta.env.VITE_CG_API_KEY;
          const options = { method: 'GET', headers: { 'x-cg-api-key': apiKey } };
              fetch("https://api.coingecko.com/api/v3/search/trending?",options)
              .then(res => res.json())
              .then(res => {
                const newData = res.coins.map((coin)=>coin.item)
                setTrending(newData)
              })
              .catch(err => console.error(err));
      },[])



  // useEffect(() => {
  //   const newData = data.coins.map((coin) => coin.item)
  //   setTrending(newData)
  //   //console.log(trending)
  // }, [])



  

  

  //console.log(trending)
  return (
    <div className='bg-[#0b0f14] text-white p-5 min-h-screen pb-5'>
      <div className=''>
        <div
          className='flex flex-col items-center justify-center gap-y-6'
        >
          <h1
            className='font-semibold text-4xl lg:text-6xl bg-linear-to-r text-left from-orange-300 via-amber-300 to-amber-50 bg-clip-text text-transparent p-2'
          >Your favorite crypto site just got better!</h1>
          

          <Search />
          <p
          className='font-semibold text-4xl text-orange-400'
          >Or</p>
          <p 
          className='font-semibold text-4xl bg-linear-to-r from-orange-300 via-amber-200 to-amber-50 bg-clip-text text-transparent p-1'
          >Trending Coins</p>
        </div>
      </div>
      <Table trending={trending} />
    </div>
  )
}