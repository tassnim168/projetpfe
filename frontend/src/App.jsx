import React from 'react'
import Navbar from './component/navbar/navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './component/Home/Home'
import Cart from './component/Cart/Cart'

const App = () => {
  return (
    <div className='app'>
      <Navbar />
      <Home/>
       
      {/*<Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
      </Routes>*/}

       
    </div>
  )
}

export default App