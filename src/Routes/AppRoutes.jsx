import { Route, Routes } from "react-router-dom"
import Home from '../pages/Home'
import Login from "../pages/Login"
import Products from "../pages/Products"
import WishList from "../pages/WishList"
import Register from "../pages/Register"
import LayoutPart from "../components/Layout/LayoutPart"
import ForgotPassword from "../pages/ForgotPassword"
function AppRoutes() {
  return (
    <>
    <Routes>
 <Route path='/login' element={<Login/>}/>
<Route path='/register' element={<Register/>}/>
<Route path="/forgot-password" element={<ForgotPassword/>}/>
<Route path='/' element={<LayoutPart/>}>
<Route path="/home" element={<Home/>}/>
<Route path='/whishList' element={<WishList/>}/>
<Route path='/products' element={<Products/>}/>
</Route>



    </Routes>
   
    </>
  )
}

export default AppRoutes