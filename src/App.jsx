import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes, Route} from "react-router-dom"
import Header from './assets/Header'
import Home from './assets/Home'
import SignIn from './assets/SignIn'
import SignUp from './assets/SignUp'
import CartItems from './assets/CartItems'
import Footer from './assets/Footer'
import ForgotPassword from './assets/ForgotPassword'
import AdminRoute from './assets/AdminRoutes'
import Dashboard from './assets/User/Dashboard'
import AdminDashboard from './assets/admin/AdminDashboard'
import PrivateRoute from './assets/PrivateRoutes'
import CreateCategory from './assets/admin/CreateCategory'
import CreateProduct from './assets/admin/CreateProduct'
import UpdateProduct from './assets/admin/UpdateProduct'
import Products from './assets/admin/Products'
import Users from './assets/admin/Users'
import Profile from './assets/User/Profile'
import Orders from './assets/User/Orders'
import Search from './assets/Search'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
     <Header/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/signin' element={<SignIn/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/cartitems' element={<CartItems/>}/>
      <Route path='/forgotpassword' element={<ForgotPassword/>}/>
      <Route path='/search' element={<Search/>}/>

      <Route path='/Dashboard' element={<AdminRoute/>}>
      <Route path="admin" element={<AdminDashboard/>}/>
      <Route path="admin/create-category" element={<CreateCategory/>}/>
      <Route path="admin/create-product" element={<CreateProduct/>}/>
      <Route path="admin/update-product/:slug" element={<UpdateProduct/>}/>
      <Route path="admin/products" element={<Products/>}/>
      <Route path="admin/users" element={<Users/>}/>
      </Route>

      <Route path='/Dashboard' element={<PrivateRoute/>}>
      <Route path="user" element={<Dashboard/>}/>
      <Route path="user/profile" element={<Profile/>}/>
      <Route path="user/orders" element={<Orders/>}/>
      </Route>

     </Routes>
     <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
