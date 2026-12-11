
import { useState, useEffect } from 'react';
import { FaShoppingCart ,FaLock } from 'react-icons/fa';
import { FiChevronDown } from 'react-icons/fi';
import api from '../../api/api';
import PageLoader from '../PageLoader';

export default function Ordersummery({
  odrloading,
  product,
  quantity,
  selectsize,
  Placeorder
}) {
  // const [product, Setproduct] = useState(null);
  const [isOpen, SetisOpen] = useState(false);
  const [loading , Setloading]=useState(false);

  const placeodr = async()=>{
    try{
      Setloading(true);
      const res = await Placeorder();
      

    }finally{
      Setloading(false);
    }
  };

  // useEffect(() => {
  //   if (!productId) return;

    
  //   productinfo();
  // }, [productId]);

  return (
    <div className="bg-white rounded-lg border border-[#E9E3DC] p-4 md:min-h-[400px]">

      {/* Mobile Header */}
      <button
        type="button"
        onClick={() => SetisOpen(!isOpen)}
        className="w-full flex items-center justify-between md:hidden"
      >
        <div className="flex items-center gap-3">
          <FaShoppingCart color="#BD5D3C" size={22} />
          <span className="font-semibold text-sm text-[#302723]">
            Order Summary
          </span>
        </div>

        <FiChevronDown
          size={20}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center gap-3 mb-5">
        <FaShoppingCart color="#BD5D3C" size={25} />
        <h2 className="font-semibold text-xl text-[#302723]">
          Order Summary
        </h2>
      </div>

      {/* Order Summary Content */}
      {odrloading ?(
        <PageLoader height="350px"/>
      ):(
        <div
        className={`${
          isOpen ? "block mt-4" : "hidden"
        } md:block md:mt-0`}
      >
        {!product ? (
          <p className="text-sm text-gray-500">Loading product...</p>
        ) : (
          <>
            {/* Product Details */}
            <div className="flex gap-3  border-b border-[#E9E3DC] pb-4">
              <img
                src={product.image}
                alt={product.title}
                className="w-24 h-24 sm:w-30 sm:h-30 object-cover rounded-xl"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-[#302723]">
                  {product.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Size: {selectsize} | Qty: {quantity}
                </p>

                <div className="flex justify-end"><p className="font-semibold mt-2 ">
                  ₹{product.price * quantity}
                </p>
                </div>
              </div>
            </div>

            {/* Price Details */}
            <div className="space-y-3 py-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{product.price * quantity}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span>₹49</span>
              </div>
              <div className="flex justify-between">
                <span>Discount</span>
                <span className='text-green-700 font-semibold'>-₹200</span>
              </div>
        

              <div className=" hidden border-t border-[#E9E3DC] pt-3 md:flex justify-between font-bold text-lg">
                <span>Grand Total</span>
                <span>₹{product.price * quantity + 49-200}</span>
              </div>
              <button className=' hidden md:flex items-center justify-center w-full bg-[#c8542e] py-2 rounded-xl text-white font-semibold mt-6 hover:-translate-y-1 transition duration-100 cursor-pointer gap-2'
              onClick={placeodr}> <FaLock size={15}/>{!loading ?"Place Order":"Placing order..."}</button>
            </div>
          </>
        )}
      </div>
      )}
      
    </div>
  );
}
