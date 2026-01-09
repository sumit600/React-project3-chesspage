import React from 'react'
import Page1 from '../components/Page1'
import Learn from '../components/Learn'
import Story from '../components/Story'
import Product from '../components/Product'
import Contact from '../components/Contact'
import Login from '../components/Login'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<Page1/>} />
        <Route path='/learn' element={<Learn/>} />
        <Route path='/story' element={<Story/>} />
        <Route path='/Product' element={<Product/>} />
        <Route path='/Contact' element={<Contact/>} />
        <Route path='/Login' element={<Login/>} />
        
      </Routes>  
    </div>
  )
}

export default App