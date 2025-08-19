import React, { useEffect, useState } from 'react'
import database from '../data'

const Card = () => {
    
    
    const [data , setData] = useState([]);
    
    
    return (
        <div className='bg-white text-black py-[40px]'>
        
        <h1 className='text-5xl md:text-8xl text-center mb-4 font-bold'>Products</h1>
        <div className='max-w-[1550px]  w-full mx-auto px-5 flex flex-wrap justify-between gap-7'>
        {database.map((item , id) => 
            <div className='w-80 shadow-xl mx-auto shadow-black bg-gray-500 p-4 rounded-3xl flex flex-col items-center justify-center text-center gap-3' key={id}>
            <img src={item.img}/>
            <h2 className='text-black'>{item.name}</h2>
            <strong className='text-black'>{item.price}</strong>
            <button className='btn '>Buy Now</button>
            </div>
        )}
        
        </div>
        
        
        </div>
    )
}

export default Card
