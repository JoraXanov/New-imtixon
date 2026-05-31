import React, { useEffect } from 'react'
import { Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";
import ProductCard from "./pages/ProductCard";
import Hero from './components/Hero/Hero'
import Navbox from './components/Navbox/Navbox'
import Header from './components/Header/Header'
import Services from './components/Services/Services'
import Products from './components/Products/Products'
import Mijozlar from './components/Mijozlar/Mijozlar'
import "./App.css"
import AOS from "aos";


function Home() {
  return (
    <>
      <Hero />
      <Header />
      <Navbox />
      <Services />
      <Products />
      <Mijozlar />
    </>
  );
}

import Footer from './components/Footer/Footer'

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
  <Route path="/product/:id" element={<ProductDetail />} />
  <Route path="/shop" element={<ProductCard />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
