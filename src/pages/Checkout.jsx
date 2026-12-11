import React, { useEffect, useState } from 'react'
import {TbHanger}from "react-icons/tb"
import { FaLock,FaShoppingCart,} from 'react-icons/fa'
import { useLocation ,useNavigate } from 'react-router-dom';
import { FaLocationDot ,FaShieldHalved ,FaTruck ,FaHeadphones } from 'react-icons/fa6';
import Saveddeleveryadd from '../components/checkout/Saveddeleveryadd';
import Paymentmethod from '../components/checkout/Paymentmethod';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import Ordersummery from '../components/checkout/Ordersummery';
import PlaceOrderBar from '../components/checkout/PlaceOrderBar';
import { detailVariant } from '../components/Animation';
import {motion} from "framer-motion"

export default function Checkout() {
    const {state} =useLocation();
    const {user ,checkAuth}=useAuth()
    const navigate = useNavigate();
    const {productId ,selectsize ,quantity}= state ||{};
    const [address ,Setaddress]=useState([]);
    const [selectadd , Setselectadd]=useState(address[0]);
    const [newname ,Setnewname]=useState("");
    const [newphone ,Setnewphone]=useState("");
    const [newadd,Setnewadd]=useState("");
    const [product ,Setproduct]=useState("");
    const [paymentmethod ,Setpaymentmethod]=useState("COD");
    const [loading , setloading]=useState(false);
    

    useEffect(()=>{
        if(!productId) return ;

        productinfo();
    },[productId]);

    useEffect(()=>{

     const Useraddress =user?.addresses ||[];
     Setaddress(Useraddress);
     if(!selectadd && Useraddress.length>0) Setselectadd(Useraddress[0]);

    },[user?.addresses]);
    
    // console.log(productId,selectsize,quantity);

    const productinfo=async()=>{

       try {  
        setloading(true);
        const {data} =await api.get(`/products/detail/${productId}`);
        Setproduct(data.product);
        // console.log(product)
        }catch(err){
            console.log(err);
        }
        finally{
            setloading(false);
        }
    };
    
    const newaddress=async(name,phone,add)=>{
        // Setnewadd(add);
        // Setnewname(name);
        // Setnewphone(phone);
        try{
            const {data} =await api.post("/users/add-address",{
                name,add,phone
            });
            
            console.log(data);
            await checkAuth();
            return true;

            
            
        }catch(err){
            console.log(err);
            return false;
        }

    }
    const handlesubmit =(add)=>{
        Setselectadd(add);
    }

    const placeorder=async()=>{
        try  { console.log(selectadd) 
            const {data} =  await api.post("/orders/placeorder",{
             productId,
             selectadd,
             paymentmethod,
             quantity,
             selectsize,

            });
             
            // console.log(data.message);
            // SetorderId(data.orderId);
            // console.log(data.orderId);
            navigate(`/ordersuccess/${data.orderId}`);
            return true;
        }catch(err){
            console.log(err);
            return false ;
        }
    };

    const deleteAddress =async(id)=>{
      try {  const {data} = await api.delete(`users/deleteadd/${id}`);
        console.log(data);
        await checkAuth();
    }catch(err){
        console.log(err);
    }
        
    }
    

  return (
    <div className='bg-[#FAF1EC]  w-full min-h-screen'>
        <div className=' max-w-[1340px] mx-auto px-3 lg:px-8 pb-15'>
            <div className='flex items-center  justify-center md:justify-between py-3 border-b border-neutral-200'>
                <div>
                    <div className='flex items-center gap-2 font-'>
                        <div className='text-[#BD5D3C] text-4xl'><TbHanger/></div>
                        <div className='text-[#A83F20] font-bold  text-xl lg:text-2xl font-display'>Glamkudi</div>
                    </div>
                    <p className='text-[#493832] text-xs font-semibold pl-12'>Style.Shope.shine</p>
                </div>
                <div className='hidden md:flex items-center gap-1 '><FaLock  size={18} color='#A83F20' /><p className='text-md'>Secure Checkout</p></div>
            </div>

            <div className='flex sm:gap-5 flex-col md:flex-row'>
                <div className='w-full md:w-[65%] address '>
                    <div className='mt-3 '>
                            <div className='flex items-center gap-2 font-'>
                                <div className='text-[#BD5D3C] text-xl'><FaShoppingCart/></div>
                                <div className='text-brand-dark font-bold  text-md lg:text-xl font-display'>Checkout</div>
                            </div>
                            <p className='text-[#493832] text-xs font-semibold pl-7'>Complete your order with ease</p>
                    </div>

                    <div
                    

                     className='w-full mt-4 border border-neutral-200 p-4 bg-[#FFFFFF] rounded-md'>
                        <span className='flex items-center gap-1 mb-4 '><FaLocationDot color='#BD5D3C'/><p className='text-md'>Delevery 
                        Address</p></span>
                        <Saveddeleveryadd
                        address ={address}
                        Setaddress={Setaddress}
                        onAddresselect={handlesubmit}
                        Addnewaddress={newaddress}
                        deleteAddress={deleteAddress}/>
                    </div>

                    <div className='payment method p-3 bg-[#FFFFFF] mt-4 border border-neutral-200 rounded-md'>
                        <Paymentmethod
                        paymentmethod={paymentmethod}
                        Setpaymentmethod={Setpaymentmethod}/>
                    </div>

                </div>

                <div className='w-full  mt-3 md:mt-15  mb-5 md:p-4 bg-[#FFFFFF] border border-neutral-200 rounded-md md:w-[35%] h-fit'>
                    <Ordersummery 
                    odrloading={loading}
                    product={product}
                    quantity={quantity}
                    selectsize={selectsize}
                    Placeorder={placeorder}
                    />
                </div>

                


                    
            </div>

            
            
        </div>

        <div className=' hidden md:flex items-center justify-center bg-[#FFF0E6] w-full fixed bottom-0 py-3  border border-[#E9E3DC]'>
            <div className='flex'>
                <div className='flex items-center px-6 border-r-3 border-[#BD5D3C] gap-3'><FaShieldHalved color='#BD5D3C '/><p           className='text-[#493832]'>100% Secure Payments</p>
                </div>

                <div className='flex items-center px-6 border-r-3 border-[#BD5D3C] gap-3'>< FaTruck color='#BD5D3C '/><p className='text-[#493832]'>Fast & Reliable Delivery</p></div>

                <div className='flex items-center px-6  gap-3'><FaHeadphones color='#BD5D3C '/><p className='text-[#493832]'>Easy Returns</p></div>
             </div>
        </div>

        <div className="md:hidden fixed bottom-0 r-0 z-50 w-full ">
                    <PlaceOrderBar
                    odrloading={loading}
                    grandtotal={product.price}
                    placeorder={placeorder}/>
                   
                </div>
      
    </div>
  )
}
