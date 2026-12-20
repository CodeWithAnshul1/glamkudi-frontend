
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar'
import {products} from "../assets/product"
import ProductCard from '../components/ProductCard';
import {useState ,useEffect} from "react";
import api from "../api/api";
import { useAuth } from '../context/AuthContext';
import SEO from '../components/SEO';


export default function Home() {
  const {user}=useAuth();
  const [data ,setdata]=useState([]);
  const [count ,setcount]=useState("");
  const [search , setsearch]=useState("");
  const [loading , setloading]=useState(false);
  const [wishlistid , setwishlistid]=useState([]);
  const [msg ,setmsgs]=useState("");

  useEffect(()=>{

    if(!search.trim()) return ;
    
  const timer = setTimeout(()=>{
    searchitem();
  },2000);
  return ()=> {

    clearTimeout(timer);
  }

  },[search]);

 useEffect(()=>{
  fetchuser()
 },[]);

 useEffect(()=>{
  if(user) getwishlist();
},[user ]);

//  const fetchuser =async ()=>{
//   try{
//     const res = await api.get("/products/product-fetch");

//     setdata(res.data.product);
//     setcount(res.data.count);
//     console.log(data,count);
    

//   }catch(err){
//     console.log(err);

//   }
const fetchuser = async () => {
  try {
    setloading(true);
    // console.log(user);
    const res = await api.get("/products/product-fetch");

    console.log("FULL API RESPONSE:", res.data);

    setdata(res.data.product || []);
    setcount(res.data.count ?? 0);
  } catch (err) {
    console.log("API ERROR:", err.response?.data || err.message);
  }finally{
    setloading(false);
  }

};

const getwishlist = async() =>{
  try{
    const {data } = await api.get("/wishlist/getwishlist");

    setwishlistid(data.wishlist.map( id => id.toString()));
    console.log(data.wishlist);
  }catch(err){
    console.log(err.response?.data?.message ||err );

  }
};

  const searchitem = async() =>{

    try{
      // console.log(search);
      const {data} = await api.get("/products/search-product",{
        params:{
          search:search
        }

    });
    console.log(data);
    setdata(data.product);
    console.log(search);
  }catch(err){
    // console.log(err);

  }
  }

  const wishlist = async(productId)=>{
    try {
      const {data} = await api.post(`/wishlist/togle/${productId}`);
      console.log(data.message);
      setmsgs(data.message)
      if(data.action === "added") {
        setwishlistid(prev=> prev.includes(productId)? prev :[...prev,productId]);
      }else{
        setwishlistid(prev => prev.filter(item => item !== productId));
      }

      setTimeout(() => {
      setmsgs("");
    }, 2000);
    }
    catch(err){
      console.log(err.response?.data?.message || err);
    }
  
  };
 

  return (
    <>
    <SEO
      title="Women's Fashion Store"
      description="Discover women's fashion, beauty and lifestyle products at Glamkudi."
      robots="index ,follow"/>
    <div>
        <>

        <Navbar search={search}
        setsearch={setsearch}
        searchitem={searchitem}/>
        <Hero/>
        <div className='w-full py-8 bg-[rgb(252,244,237)]  font-DM Sans, Arial, sans-serif'>
          <div className=' flex gap-3  max-w-[1240px] mx-auto px-2 xl:px-0  '>
            {
             loading ?(
              <div className="min-h-[400px] w-full flex items-center justify-center">
                <div className="h-12 w-12 border-4 border-[#E9E3DC] border-t-[#BD5D3C] rounded-full animate-spin"></div>
              </div>
             ):(
              <div className=' w-full grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 transition transform-300 hover:translate-y-'>
                {data?.map((item)=>(
                  
                         <ProductCard
                    key={item._id}
                    data={item}
                    wishlist={wishlist}
                    iswishlisted ={wishlistid.includes(item._id.toString())}
                    />

                   
                ))}
            </div>
             )

            }
            {/* <div className='hidden xl:block'></div> */}
            {msg&&(
              <div className="fixed bottom-5 right-0 rounded-lg bg-[#F7E9DF] text-[#8F4934] flex justify-center items-center py-2 z-[500] shadow-lg w-full">
                {msg}
              </div>
            )}
            
          </div>
        </div>
        <Footer/>
      </>
    </div>
    </>
  );
}
