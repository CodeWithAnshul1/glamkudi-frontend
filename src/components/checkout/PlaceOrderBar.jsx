
import React, { useState } from 'react'
import { FaLock } from 'react-icons/fa'
import PageLoader from '../PageLoader';
// import { Opacity } from 'lucide-react';
import {motion} from "framer-motion"

export default function PlaceOrderBar({
  odrloading,
  grandtotal,
  placeorder
}) {
  const [loading , Setloading]=useState(false);

  const placeord =async()=>{
    try{
      Setloading(true);
      const res = await placeorder();
    }finally{
      Setloading(false);
    }
  }
  return (
    <div className='relative z-50 flex items-center justify-between py-4 px-4 bg-[#FFFBF8] border-t border-[#E9E3DC] shadow-[0_-6px_20px_rgba(48,39,35,0.15)]'>

      <div className="flex flex-col">
          {odrloading ?(
            // <PageLoader height='2px'/>
            <motion.div 
            animate ={{x :[-10 ,0,10]}}
            transition={{duration :0.3}}
            className="flex gap-2">
              <div className=" w-[2px] border-1 border-t-black"></div>
              <div className=" w-[2px] border-1 border-t-black"></div>
              <div className=" w-[2px] border-1 border-t-black"></div>
            </motion.div>
          )
          :(

        <h1 className='text-xl font-semibold'>
          ₹{grandtotal}
        </h1>
          )}
        <span className='text-xs text-[#8A817B]'>
          Grand Total
        </span>
      </div>

      <button
        className='flex gap-2 items-center bg-[#c8542e] py-3 px-8 rounded-xl text-white text-sm font-semibold'
        onClick={placeord}
      >
        <FaLock size={15} />
        {
          !loading ? "Place Order":"Placing Order"
        }
      </button>

    </div>
  )
}
