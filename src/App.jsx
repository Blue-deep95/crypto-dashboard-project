import React, { useState,useEffect } from 'react'
import { createContext } from 'react'
import Navbar from './Components/Navbar'
import Trending from './Pages/Trending'
import CoinDetailPage from './Pages/CoinDetail'
import SearchPage from './Pages/SearchPage'
import Favorite from './Pages/Favorite'
import SearchLayout from './Pages/SearchLayout'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

export const FavoriteContext = createContext()


export default function App() {

  const [favoriteItems,setFavoriteItems] = useState(()=>JSON.parse(localStorage.getItem("favorite"))|| [])


  let idSet = new Set()
  favoriteItems.forEach((item)=>{
    idSet.add(item.id)
  })
  //console.log(idSet)
  



  function handleFavorites(item){
    
      if (idSet.has(item.id)){
        idSet.delete(item.id)
        setFavoriteItems(prev=>prev.filter((coin)=>coin.id!==item.id))

      }
      else{
        setFavoriteItems(prev=>[...prev,item])

      }
  }

  // Storing items in local storage using useEffect because setfunctions are asynchronus they run later than normal  
  // so set the dependecy array as state
  useEffect(()=>{
      localStorage.setItem("favorite",JSON.stringify(favoriteItems))
    
  },[favoriteItems])
  
  return (
        <FavoriteContext.Provider value={{idSet,handleFavorites,favoriteItems}}>
      <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Trending />}/>
        <Route path='/:id' element={<CoinDetailPage />}/>
        <Route path="/search" element={<SearchLayout />} />
        <Route path='/search/:query' element={<SearchPage/>}/>
        <Route path="/favorite" element={<Favorite />} />
      </Routes>
      
      </BrowserRouter>
      </FavoriteContext.Provider>
    
  )
}
