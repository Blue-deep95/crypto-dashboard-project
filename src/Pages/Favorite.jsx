import React, { useState, useContext } from 'react'
import searchdata from "../../sampledata/searchData.json"
import Thumbs from "../Components/Thumbs"
import { FavoriteContext } from '../App'
import { useNavigate } from 'react-router-dom'

export default function Favorite() {


    const { favoriteItems, idSet, handleFavorites } = useContext(FavoriteContext)
    const navigate = useNavigate()

    const renderFavorites = favoriteItems.map((item) => (
        <div key={item.id}
            className='text-white bg-[#131619] flex flex-col max-w-45  gap-y-5 justify-evenly p-2 rounded-xl
        transition-transform duration-300 hover:scale-105 '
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
                    {item.symbol} </h4>
                <div
                    className='text-2xl'
                    onClick={() => handleFavorites({ id: item.id, large: item.large, name: item.name, symbol: item.symbol })}
                >
                    {idSet.has(item.id) ? <Thumbs on={true} /> : <Thumbs />}

                </div>
            </div>


        </div>
    ))

    return (
        <div
            className='text-xl bg-[#0b0f14] flex flex-col gap-y-15 items-center pt-10 pb-10 min-h-screen'
        >
            <h1
                className='text-white text-3xl'
            >
                Favorites
            </h1>
            <div
                className='grid grid-cols-2   md:grid-cols-3 lg:grid-cols-4 p-2 gap-y-7 gap-x-10'
            >

                {favoriteItems ? renderFavorites : null}

            </div>
        </div>
    )
}
