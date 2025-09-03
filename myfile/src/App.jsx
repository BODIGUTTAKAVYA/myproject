
import './App.css'
import Input from './component/reducx/input/input'
import Output from './component/reducx/output/output'
import { Route, Routes } from "react-router-dom"
import Nav from './component/router/nav/nav'
import Profile from './component/router/profile/profile.jsx'
import Contact from './component/router/contactUs/contact.jsx'
import Home from "./component/router/home/home.jsx"
import Products from './component/router/product/product'
import Productdetails from './component/router/product-details/productdetail.jsx'

function App() {


  return (
    <>
      
      <Nav />
      <Routes>
        <Route path={"/"} element={<Home />}></Route>
        <Route path={"/profile"} element={<Profile />}></Route>
        <Route path={"/products"} element={<Products />}></Route>
        <Route path={"/contact"} element={<Contact />}></Route>
        <Route path={"/product-details"} element={<Productdetails />}></Route>
      </Routes >

  

    </>


  )
}
export default App
