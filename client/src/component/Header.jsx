import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'

const Header = () => {
  const {userData} = useContext(AppContent)
  return (
    <div className="flex flex-col items-center mt-28 sm:mt-36 px-4 text-center text-gray-800 max-w-2xl">  
    
          <img
            src={assets.header_img}
            className="w-60 sm:w-72 md:w-80 mb-6"
            alt="header"
          />
    
          <h1 className="flex items-center gap-2 text-2xl sm:text-3xl md:text-4xl font-bold">
            Hey Developer{" "}
            <span className="text-black">
              {userData ? userData.name : ""}
            </span>
            <img className="w-6 sm:w-8" src={assets.hand_wave} alt="wave" />
          </h1>
    
          <h2 className="mt-4 text-lg sm:text-xl text-gray-600">
            Welcome to our app
          </h2>
    
          <p className="mt-2 text-sm sm:text-base text-gray-500">
            Let’s start your journey 🚀
          </p>
    
          <button className="mt-6 bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition duration-200 shadow-md">
            Get Started
          </button>
          </div>
  )
}

export default Header
