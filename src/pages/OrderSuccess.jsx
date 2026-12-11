import React, { useState,useEffect, } from 'react'
import { FaCheckCircle ,FaArrowRight ,FaHeart} from 'react-icons/fa'
import { ShoppingBag ,Heart , CircleX} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {motion} from "framer-motion";
import { useParams } from 'react-router-dom';
import { containerVariant,childrenVariant } from '../Animation/orderSuccessVariants';
import api from '../api/api';
import { ExactDeliveryTruck } from '../components/Icons';
import PageLoader from '../components/PageLoader';
import { buttonVariant } from '../components/Animation';

export default function OrderSuccess() {
  const {id}= useParams();
  const [loading , Setloading]=useState(true);
  const [order , setorder]=useState([]);
  const navigate = useNavigate();

  useEffect(()=>{
    fetchorder();
  },[]);


  const fetchorder = async () => {
    try{
      console.log(id);
      Setloading(true);
      const {data}= await api.get(`/orders/fetch-successorder/${id}`);
      console.log(data);
      setorder(data.order);
    }catch(err){
      console.log(err.response?.data?.message ||err);
      setorder(null);
    }finally{
      Setloading(false);
    }
  };
  return (
    <div className='w-full h-screen bg-[#fffdf9] px-3 md:px-5'>

      {loading  ?(
        <PageLoader />
      ):(
        
         
            order ?(
              <>
              
          
      <div className="max-w-[1240px] mx-auto">

         
        <div className="flex flex-col items-center">
        
          <motion.div 
          initial={{scale : 0}}
          animate={{scale : 1}}
          transition={{duration : 0.6,
            type :"spring",
            stiffness : 200
          }}
          className="mt-10"><FaCheckCircle size={70} color='#BD5D3C'/></motion.div>
          <motion.h1 
          initial={{opacity:0, y : 30}}
          animate={{opacity : 1 , y : 0}}
          transition={{duration : 0.8}}
          className=" text-[#302723] font-display  text-3xl md:text-4xl font-semibold ">Order Confirmed!</motion.h1>
          <motion.p 
          initial={{opacity : 0 , y : 15 }}
          animate ={{opacity : 1 , y : 0}}
          transition ={{
            duration : 0.7,
            delay : 0.3
          }}
           className='text-[#76665E] text-sm font-lato  mt-1 sm:mt-3'>Thank you for shopping with Glamkudi.</motion.p>

           <motion.div 
           initial ={{opacity : 0 , y : 15 }}
           animate ={{opacity : 1 , y : 0}}
           transition={{duration:0.7
            ,delay :0.3
           }}
           className=" flex gap-2  mt-2 sm:mt-3 px-4 py-1 bg-[#DCFCE7] rounded-full items-center text-sm  text-[#166534] font-lato"> <FaCheckCircle size={15}/>Successfully Placed</motion.div>

        </div>

        <motion.div
        variants={containerVariant}
        initial="hidden"
        animate="visible"
         className="w-full mt-10 flex p-4 justify-between bg-white rounded-xl border border-[#E9E3DC]">
          <motion.div
          variants={childrenVariant}
          initial="hidden"
          animate="visible"
           className="flex items-center justify-center flex-col border-r border-[#E9E3DC] w-full">
            <p className='text-[#76665E] font-lato text-xs sm:text-[16px]'>Order ID</p>
            <span className='text-sm sm:text-xl text-[#302723] font-semibold font-lato'>#GK6B138D</span>
          </motion.div>
          <motion.div 
          variants={childrenVariant}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center flex-col border-r border-[#E9E3DC] w-full">
            <p className='text-[#76665E] font-lato text-xs sm:text-[16px]'>Payment Method</p>
            <span className='hidden sm:block text-sm sm:text-xl text-[#302723] font-semibold font-lato'>{order.paymentMethod}</span>
            <span className='sm:hidden text-sm sm:text-xl text-[#302723] font-semibold font-lato'>C O D</span>
            
          </motion.div>
          <motion.div 
          variants={childrenVariant}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center flex-col  w-full">
            <p className='text-[#76665E] font-lato text-xs sm:text-[16px]'>Total Ammount</p>
            <span className=' text-sm sm:text-xl text-[#302723] font-semibold font-lato'>{order?.grandTotal}</span>
          </motion.div>
        </motion.div>

        <motion.div 
        initial={{opacity : 0, y : 30 }}
        animate={{opacity : 1 , y : 0}}
        transition={{
          duration : 0.7,
          delay : 0.5
        }}
        className="mt-10 flex flex-col">
          {/* <h1 className='text-xl font-semibold font-playfair'><ShoppingBag size={25}/>Your Order</h1> */}
          <div className="flex items-center gap-1">
            <ShoppingBag size={20} color='#BD5D3C'/>
            <h1 className='text-xl font-semibold font-playfair'>Your Order</h1>

          </div>
          <motion.div
           initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.7 }}
           whileHover={{ y: -3 }}
           className="flex w-full mt-3 gap-6 bg-white border border-[#E9E3DC] p-3 md:px-10 rounded-2xl">
            <div className="shrink-0">
              <motion.img 
              initial={{opacity : 0 , scale : 0.85}}
              animate={{opacity : 1 , scale : 1}}
              transition={{duration : 0.6 , delay : 0.8}}
              className='w-30 h-30 sm:h-30 sm:w-30 xl:h-40 xl:w-40 object-cover rounded-lg ' src={order.items?.[0]?.image} alt="tr"/>
            </div>
            <div className="flex  w-full justify-between">
              <div className="">
                <span className='text-lg font-lato'>{order.items?.[0]?.name}</span>
                <p className='flex text-[#76665E]'>Quantity :{order.items?.[0]?.quantity}</p>
                <h2 className=' text-md md:text-xl font-semibold font-lato mt-3'>₹{order.grandTotal}</h2>
              </div>
              <div className="hidden sm:flex flex-col pr-20 md:pr-30 items-center">
                <motion.div
                animate={{
                  x:[0 ,25,0]
                }}
                transition={{duration : 2 , repeat : Infinity , ease : "easeInOut"}}

                 className="">

                <ExactDeliveryTruck size={100}/>
                </motion.div>
                <h2 className='font-display font-semibold -my-2 mb-2 text-xl'>What's next?</h2>
                <p className='text-[#76665E] font-display'>We'll keep you updated </p>
                <p className='text-[#76665E]  font-display'>about your order status.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-center mt-5 gap-5">
          <motion.button 
          initial ={{y:4 , scale : 1.02}}
          animate ={{scale : 0.96}}
          transition={{type :"spring" , stiffness : 300 , damping : 15}}
          onClick={()=>navigate("/profile/orders")}
          className=' flex  items-center  gap-2 text-white bg-[#BD5D3C] font-semibold font-display text-sm px-10 py-2 rounded-2xl justify-center  hover:-translate-y-1 duration-105'>View My Order <FaArrowRight size={15}/></motion.button>
          <motion.button
          initial ={{y:4 , scale : 1.02}}
          animate ={{scale : 0.96}}
          transition={{type :"spring" , stiffness : 300 , damping : 15}}
            onClick={()=>navigate("/")}
          className='text-[#BD5D3C] text-sm font-semibold font-display border border-[#BD5D3C] px-10 py-2 rounded-2xl hover:-translate-y-1 duration-105'>Continue Shopping</motion.button>
        </div>
      </div>

      <div className="flex items-center justify-center mt-5">
        <p className=' flex items-center font-alex text-3xl text-[#BD5D3C] gap-2 '>Happy Shopping ღ </p>
      </div>
      
    </>     ):(
      <div className="max-w-[1240px] mx-auto">
        <div className="flex flex-col items-center justify-center">
            <motion.div 
          initial={{scale : 0}}
          animate={{scale : 1}}
          transition={{duration : 0.6,
            type :"spring",
            stiffness : 200
          }}
          className="mt-10"><CircleX size={70} color='#BD5D3C'/></motion.div>
          <motion.h1 
          initial={{opacity:0, y : 30}}
          animate={{opacity : 1 , y : 0}}
          transition={{duration : 0.8}}
          className=" text-[#302723] font-display  text-3xl md:text-4xl font-semibold ">Order Failed </motion.h1>
          <motion.p 
          initial={{opacity : 0 , y : 15 }}
          animate ={{opacity : 1 , y : 0}}
          transition ={{
            duration : 0.7,
            delay : 0.3
          }}
           className='text-[#76665E] text-lg font-lato  mt-1 sm:mt-3'>We are sorry ! We couldn't retrieve your  order details.</motion.p>
          <motion.p 
          initial={{opacity : 0 , y : 15 }}
          animate ={{opacity : 1 , y : 0}}
          transition ={{
            duration : 0.7,
            delay : 0.3
          }}
           className='text-[#76665E] text-lg font-lato  mt-1 sm:mt-3'>This may be due to a technical issue on our side . We sincerely apologize for the inconvenience.</motion.p>

          <motion.p 
          initial={{opacity : 0 , y : 15 }}
          animate ={{opacity : 1 , y : 0}}
          transition ={{
            duration : 0.7,
            delay : 0.3
          }}
           className='text-brand-dark text-lg font-lato font-semibold mt-1 sm:mt-3'>Please try again. We're here to help !</motion.p>

           <motion.button
           variants={buttonVariant}
            initial="hidden"
            animate="visible"
            className='bg-[#BD5D3C] px-5 py-2 rounded-2xl mt-3 text-white'
            onClick={()=>navigate("/")}
           >
            Continue Shopping
           </motion.button>

           

        </div>
      </div>
    )
                 )}
    </div>
  )
}
