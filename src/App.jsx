import { useState } from 'react'
import './App.css'
import {  BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from './pages/Landing';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from './components/Header';
import Register from './pages/Register';
import Login from './pages/Login';
import Footer from './components/Footer';
import Cart from './pages/Cart';
import Wishlist from './pages/WishList';
import Admin from './pages/Admin';
import AllProducts from './products/AllProducts';
import Fruits from './products/Fruits';
import Vegetable from './products/Vegetable';
import Bakery from './products/Bakery';
import Beverages from './products/Beverages';
import Dairy from './products/Dairy';
import Frozen from './products/Frozen';




function App() {
  

  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={ <Landing/> }/>
      <Route path='/register' element={ <Register/> }/>
      <Route path='/login' element={ <Login/> }/>
      <Route path='/cart' element={ <Cart/> }/>
      <Route path='/wishlist' element={ <Wishlist/> }/>
      <Route path='/allgroceries' element={ <AllProducts/> }/>
      <Route path='/fruits' element={ <Fruits/> }/>
      <Route path='/vegetables' element={ <Vegetable/> }/>
      <Route path='/bakery' element={ <Bakery/> }/>
      <Route path='/beverages' element={ <Beverages/> }/>
      <Route path='/dairy' element={ <Dairy/> }/>
      <Route path='/frozen' element={ <Frozen/> }/>
      <Route path='/admin' element={ <Admin/> }/>

    </Routes>
    <Footer/>
    </BrowserRouter>
      
    </>
  )
}

export default App
