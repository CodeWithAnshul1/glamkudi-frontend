import React, { useState } from 'react'
import {FaPen ,FaTrash} from "react-icons/fa"

export default function Saveddeleveryadd(
    {address,
    Setaddress,
    onAddresselect,
    Addnewaddress,
    deleteAddress})

{
    const [selectedadd ,Setselectedadd]=useState(0);
    const [addopen ,Setaddopen]=useState(false);
    const [name,Setname]=useState("");
    const [phone ,Setphone]=useState("");
    const [add , Setadd]=useState("");
    const [loading ,Setloading]=useState(false);

    // if(!address ||address.length===0) return(
    //     <div className=' flex justify-center border border-[#BD5D3C] rounded-full'><button  className='py-1'
    //     onClick={()=>Setaddopen(true)}>+ add new address </button></div>
    // )
   
  return (
    <>
    <div className='flex flex-col space-y-4'>
    
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-2'>

       
        {!addopen && address.map((item,index)=>(

        <div className={`flex flex-col border  p-2 rounded-lg  gap-2 ${selectedadd === index ?"bg-[#FFF0E6] border-[#BD5D3C]":"border-[#E9E3DC] bg-[#FFFAF5]"}`}
            key={index}>
                
           <div className=''>
             <input
                type= "radio"
                name="deleveryadd"
                checked={selectedadd === index}
                onChange={()=>{Setselectedadd(index);
                    onAddresselect(item)}
                    
                }
                className=' h-3 w-3 md:h-5 md:w-5 accent-[#BD5D3C]'/>
            </div>
                <div className='flex flex-col pl-6'>
                 <span className='text-[#302723]'> {item.fullName}</span>
                 <span className='text-[#493832]'>+91{item.phone}</span>
                  <span className='text-[#493832]'>{item.address}</span>
                
            </div>
            <div className=' flex w-full border-t border-[#E9E3DC] mt-4 pt-1'>
                  <button className='flex items-center justify-center gap-2  w-full border-r border-[#E9E3DC]'><FaPen color='#BD5D3C'/>Edit</button>
                <button className='flex items-center justify-center gap-2  w-full '
                onClick={()=>deleteAddress(item._id)}><FaTrash color='#BD5D3C'/>Delete</button>
              </div>

        </div>
        )) }
        
    </div>  
     {!addopen && <button className='border border-[#BD5D3C] py-2 rounded-full w-1/2'
        onClick={()=>Setaddopen(true)}>+add new addres</button>}
    </div> 
        
        
            { addopen && <form
                        onSubmit={async(e) => {
                e.preventDefault(); // Prevents the page from refreshing
                try{
                    Setloading(true);

                    const success =await Addnewaddress(name, phone, add);
                    if(success){
   
                    
                   Setaddopen(false);
                   Setname("");
                   Setphone("");
                   Setadd("");
                   }
                }finally{
                    Setloading(false);
                }

                }} className="flex flex-col space-y-2 items-center">
                <input type="text"
                required
                placeholder='Your good name'
                value={name}
                onChange={(e)=>Setname(e.target.value)}
                className='placeholder-neutral-400 py-2 w-full px-4 border border-neutral-200 rounded-lg focus:outline-none focus:border-[#BD5D3C]'/>
                
                <input type="tel"
                required
                placeholder='Contact Number'
                maxLength={10}
                minLength={10}
                inputMode='numeric'
                value={phone}
                onChange={(e)=>Setphone(e.target.value)}
                className='placeholder-neutral-400 py-2 w-full px-4 border border-neutral-200 rounded-lg focus:outline-none focus:border-[#BD5D3C]'/>

                <input type="text"
                required
                placeholder='Address'
                value={add}
                onChange={(e)=>Setadd(e.target.value)}
                className='placeholder-neutral-400 py-2 w-full px-4 border border-neutral-200 rounded-lg focus:outline-none focus:border-[#BD5D3C]'/>

                 <button  type="onsubmit" className='border border-[#BD5D3C] py-2 rounded-full w-[90px]'
                        
                             >{loading?"Saving":"Submit"}</button>
            </form>
         }
        
       
         
        
       
       
      
    
  </>
  )
}
