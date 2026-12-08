
import React, { useState } from 'react'
import { FaLock } from 'react-icons/fa'

export default function PlaceOrderBar({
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
        <h1 className='text-xl font-semibold'>
          ₹{grandtotal}
        </h1>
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
