import React from 'react'
import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <nav className='flex items-center  justify-around gap-4 px-4  rounded-t-4xl'>
    <h1 className='text-3xl font-bold text-gray-700 text-center mt-5'>
        Weather Search App 🌦️
    </h1>
    </nav>
  )
}

export default Nav