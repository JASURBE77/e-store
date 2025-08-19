import React from 'react'
import Header from './components/Header'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
    <Header/>
    <Outlet/>
<div className='sm:hidden'>
    <Footer />
  </div>        
    </div>
  )
}

export default App
