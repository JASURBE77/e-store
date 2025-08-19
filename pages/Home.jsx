import React from 'react'
import Iphone from "../assets/iphone.png"
import Card from '../components/Card'

const Home = () => {
  return (
    <div className="bg-[#211C24] text-white py-10">
      <div className="max-w-[1550px] w-full mx-auto px-5">
        
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          
          <div className="flex-1 flex flex-col gap-5 text-center md:text-left">
            <span className="text-2xl font-bold text-[#aaaaaa]">by.Sunnatbee</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold">iPhone 17 Pro</h1>
            <p className="text-xl sm:text-2xl">Created to change everything for the better. For everyone.</p>
          </div>

          <div className="flex-1 flex justify-center">
            <img 
              src={Iphone} 
              alt="iPhone 17 Pro"
              className="w-[80%] md:w-[100%] max-w-[500px] object-contain"
            />
          </div>

        </div>

      </div>
      <Card/>
    </div>
  )
}

export default Home
