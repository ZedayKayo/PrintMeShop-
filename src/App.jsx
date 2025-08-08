import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './styles/App.css'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Bootstrap from './components/Bootstrap'
import PromoBanner from './components/PromoBanner'
import BackgroundSlider from './components/BackgroundSlider'
import Features from './components/Features'
import Arrivals from './components/Arrivals'
function App() {

  return (
    <>
      <Header />
      <PromoBanner/>
      <BackgroundSlider />
      <Features />
      <Arrivals />
      <ProductList />
     
    </>
  )
}

export default App
