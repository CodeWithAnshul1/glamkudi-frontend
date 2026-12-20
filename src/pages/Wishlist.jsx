import React, { useEffect, useState } from 'react'
import SEO from "../components/SEO"
import Navbar from '../components/Navbar'
import api from '../api/api';
import ProductCard from '../components/ProductCard';
import PageLoader from '../components/PageLoader';
import { FaBoxOpen, FaRegFolderOpen } from "react-icons/fa";

export default function Wishlist() {

  useEffect(() => {
    getproduct();
  },[]);
 
    const [loading ,setloading]=useState(false);
    const [product ,setproduct]=useState([]);
  const getproduct =async ()=>{
    try{
      setloading(true);
      const {data}=await api.get("/products/wishlisted");

      setproduct(data.products);
      console.log(data);


    }catch(err){
      console.log(err.response?.data?.message || err);

    }
    finally{
      setloading(false);
    }
  };
  return (
    <>
    <SEO
      title="My Wishlist"
      description="Save your favourite dresses, handbags, beauty products and accessories in your Glamkudi wishlist. Find your favourite styles whenever you want."
      canonical="https://glamkudi.in/whislist"
      robots="noindex, follow"/>

    <div className='w-full h-screen overflow-y-auto bg-[#fffdf9]'>
      <Navbar/>
      <div className="bg-[#F7E9DF] mt-31 md:mt-17 py-10 px-3 md:px-4 xl:px-0 ">
        <div className="max-w-[1240px] mx-auto flex">
          <div className="flex flex-col md:gap-2 ">
            <h1 className='font-display text-2xl md:text-4xl font-semibold text-[#713A28]'>My Wishlist</h1>
            <p className='text-[#A65336] font-lato text-md md:text-lg'>save your favourite style for laters</p>
          </div>
        </div>
       

      </div>
       <div className="max-w-[1240px] min-h-[300px] mx-auto px-3  mt-8 border border-[#E9E3DC] shadow-[0_4px_15px_rgba(48,39,35,0.06)] rounded-2xl">

         {loading ?(
          <PageLoader height='300px'/>
         ) :(
         
          product.length>=1?(
          
           <div className=" mt-5 grid grid-cols-2 sm:grid-cols-3 md:cols-4 gap-3">
             {
            product.map((item ,index)=>(
              <ProductCard 
              key ={index}
              data={item}/>
            ))
           }
           </div>
          
          
           
          ):(
            <div className="h-[300px] w-full flex items-center justify-center">
              <FaBoxOpen size={40} color='#A65336'/>
            </div>
          )
         )}

        </div>

        
      
    </div>
    </>
  )
}
