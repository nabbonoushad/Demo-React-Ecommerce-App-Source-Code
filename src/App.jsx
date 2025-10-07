import { useState } from 'react'
import './css/App.css'
import Header from './Header'
import Body from './Body'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Category from './Category'
import SingleProduct from './SingleProduct'
import Checkout from './Checkout'
import Search from './Search'
import data from './DB/prods.json'

function App() {
  return (
    <>
    <BrowserRouter>
      <Header></Header>
      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/index.html" element={<Body />} />
        <Route path="/all-cat" element={<Body />} />

        {Object.keys(data).map(cat => (
          <Route key={cat} path={`/${cat}`} element={<Category cat={cat} />} />
        ))}
        
        <Route path="/:id/:name" element={<SingleProduct />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/search/:query" element={<Search />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}
export default App
