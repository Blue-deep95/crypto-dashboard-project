
import React from 'react'
import { FaThumbsUp } from "react-icons/fa";
import { FaRegThumbsUp } from 'react-icons/fa';

export default function Thumbs({on=false}) {
  return (
    <div>
      {on ? <FaThumbsUp  style={{color:"orange"}}/>:<FaRegThumbsUp />}
    </div>
  )
}
