import React from 'react'
import NavBra from './components/NavBra'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Banner from './components/banner/Banner'
import ContentPage from './components/ContentPage'
import Footer from './components/Footer'

const App = () => {
  return (
    <BrowserRouter>
    <NavBra/>
    <ContentPage/>
    
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
