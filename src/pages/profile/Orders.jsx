import React, { useEffect, useState } from 'react'
import api from '../../api/api'
import StatusBadge from '../../components/Orders/OrderStatusBadge';
import { FaArrowRight } from 'react-icons/fa';

export default function Orders() {
  const [order , setorder]=useState([]);

  useEffect(()=>{
    fetchorders();
  },[]);
  const fetchorders =async()=>{
    const {data} = await api.get("/orders/fetch-order");
    console.log(data.orders);
    setorder(data.orders);
  }
  return (
   <div className="h-full w-full  overflow-hidden">

    <div className="flex flex-col space-y-2">
      { order.map((item ,index)=>(
        <div className="flex flex-col md:flex-row gap-4 bg-[#FFFFFF] py-5 px-4 space-y-2 rounded-xl border border-[#F0E2D8]"
        key={index}>
            {item.items.map((product , i)=>(
              <>
              <div className="flex flex-col sm:flex-row gap-3 md:border-r border-neutral-200 pr-10 flex-1 min-w-0">
          <div className="">
            <img className='w-25 h-25 rounded-lg object-cover shrink-0 ' src={product.image} alt="product"/>
          </div>
          <div className="min-w-0">
            <p className='font-semibold font-lato'>Order ID : #GK2</p>
            <p className='text-sm  text-[#76665E] font-lato'>Placed on : {
                  new Date(item.createdAt).toLocaleString("en-IN",{
                    day:"numeric",
                    month:"short",
                    year:"numeric",
                    hour:"numeric",
                    minute:"2-digit",
                    hour12: true,
                  })}</p>
                  <p className='text-sm flex text-[#302723] font-lato'>Total Ammount : <span className='font-bold'> ₹{item.grandTotal}</span></p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between md:w-[50%] ">
          <div className="">
            <StatusBadge status = {item.orderStatus}/>
          </div>
            <div className='mt-3 md:mt-0 flex '><button className='flex items-center  w-full justify-center md:w-auto self-start h-auto gap-2 font-lato font-semibold text-[#BD5D3C] border border-[#BD5D3C] rounded-lg px-3 py-1.5 text-sm'>View Details <FaArrowRight/> </button>
            </div>
      </div>
        </>
            ))}
        
       </div>
      ))
          
      }
      
    </div>
   </div>
  )
}
