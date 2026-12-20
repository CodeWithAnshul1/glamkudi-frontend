import{ BrowserRouter, Routes , Route} from "react-router-dom";
import  Home from "../pages/Home"
import Profilelayout from "../pages/profile/Profilelayout"
import Login from "../pages/Login";
import AdminAddProduct from "../pages/AdminAddProduct";
import Productdetail from "../pages/Productdetail";
import Register from "../pages/Register";
import AdminRoutes from "./AdminRoutes";
import Profiledetail from "../pages/profile/Profiledetail";
import Orders from "../pages/profile/Orders";
import Wishlist from "../pages/Wishlist";
import Bag from "../pages/Bag";
import Address from "../pages/profile/Address";
import ChangePass from "../pages/profile/ChangePass";
import Checkout from "../pages/Checkout";
import OrderSuccess from "../pages/OrderSuccess";
import LoginRoutes from "./LoginRoutes";
import ScroolTop from "../components/ScroolTop";

export default function AppRoutes() {
  return (
    <BrowserRouter>
    <ScroolTop/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            
            <Route path="/login" element={<Login/>} />
            <Route path="/product/:id" element={<Productdetail />}/>
            <Route path="/signup" element={<Register/>}/>
            <Route path="/wishlist" element={<Wishlist/>}/>
            <Route path = "/bag" element={<Bag/>}/>

            <Route path="/checkout" element={<LoginRoutes><Checkout/></LoginRoutes>}/>
            <Route path="/ordersuccess/:id" element={<LoginRoutes><OrderSuccess/> </LoginRoutes>}/>
              
            <Route path="/profile" element={<LoginRoutes><Profilelayout/></LoginRoutes>}>
              <Route index element={<Profiledetail/>}/>
              <Route path="orders" element={<Orders/>}/>
              <Route path="addresses" element={<Address/>}/> 
              <Route path="change-password" element={<ChangePass/>}/> 
              {/* <Route path="wishlist"element={<Wishlist/>}/> */}
            </Route>

            {/* <Route element={<AdminRoutes/>}>
               <Route path="/admin/add-product" element={<AdminAddProduct/>}/>
            </Route>
            */}
            <Route element={<AdminRoutes />}>
              <Route path="/admin/add-product" element={<AdminAddProduct/>}/>
            </Route>
            
            {/* <Route path="/admin/add-product" element={<AdminRoutes><AdminAddProduct/></AdminRoutes>}/> */}

        </Routes>
    </BrowserRouter>
    
  )
}
