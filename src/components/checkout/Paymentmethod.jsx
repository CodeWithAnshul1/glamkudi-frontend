import React from 'react'
import { FaCreditCard ,FaMoneyBillAlt, } from 'react-icons/fa'
import { GiPayMoney, GiReceiveMoney } from 'react-icons/gi'
export default function Paymentmethod(
  {paymentmethod,
    Setpaymentmethod
  }
) {
  return (
    <div className='flex flex-col w-full px-2 gap-3'>
        <span className='flex gap-2 items-center font-semibold'><FaCreditCard size={20}/><h3>Payment Method</h3></span>

        <label className="flex items-center gap-4 p-4 md:px-6  border border-[#E9E3DC] rounded-lg cursor-pointer justify-between
    has-[:checked]:bg-[#FFF0E6]
    has-[:checked]:border-[#BD5D3C]">

    <div className='flex items-center gap-4 md:gap-7'>
        <input
        type="radio"
        name="payment"
        value="COD"
        checked={paymentmethod === "COD"}
        onChange={(e)=>Setpaymentmethod(e.target.value)}
        className=" h-3 md:h-5 w-3 md:w-5 accent-[#BD5D3C]"
        />

        <div className='text-green-800 text-xl md:text-2xl xl:text-4xl'><FaMoneyBillAlt/></div>

        <div>
        <p className="font-semibold text-sm md:text-md ]">Cash on Delivery</p>
        <p className="text-xs text-gray-500">Pay at your doorstep</p>
        </div>
    </div>
    <div className='text-2xl md:text-3xl xl:text-4xl'><GiReceiveMoney color='#2E7D32'/></div>

  </label>

  <label className="flex items-center justify-between gap-4 p-4 md:px-6 border border-[#E9E3DC] rounded-lg cursor-pointer
    has-[:checked]:bg-[#FFF0E6]
    has-[:checked]:border-[#BD5D3C]">

    <div className='flex items-center gap-4 md:gap-7'>
        <input
          type="radio"
          name="payment"
          value="online"
          checked={paymentmethod === "online"}
          onChange={(e)=>{
            Setpaymentmethod(e.target.value)}}
          className=" h-3 w-3 md:h-5 md:w-5 accent-[#BD5D3C]"
        />
        <div className='text-xl md:text-2xl xl:text-3xl'><FaCreditCard/></div>

       <div>
        <h3 className=" text-sm md:text-md font-semibold">Online Payment</h3>
        <p className=" hidden md:block text-sm text-gray-500">Pay securely via UPI, Cards</p>
        <span className='md:hidden flex items-center -m-1'><img src="/paymenticon.webp"
            alt="payment method images"
            className='h-7 w-9 object-contain'/>
            <img src="/gpay.png" alt="gpay icon"
            className='h-7 w-9 object-contain'/></span>
      </div>
      
    </div>
    <div className=' hidden md:flex gap-2'><img src="/paymenticon.webp"
            alt="payment method images"
            className='h-12 w-12 object-contain'/>
            <img src="/gpay.png" alt="gpay icon"
            className='h-12 w-12 object-contain'/>
      </div>

  </label>
      
    </div>
  )
}
