
import banner1 from "../../assets/banner1.png";
import banner2 from "../../assets/banner2.jpg";
import banner3 from "../../assets/banner3.jpg";

const banners = [
  {
    img: banner1,
    title: "Welcome to My Website",
    desc: "This is the first banner with some description text.",
  },
  {
    img: banner2,
    title: "Discover Amazing Things",
    desc: "Here is the second banner with a different text.",
  },
  {
    img: banner3,
    title: "Enjoy the Experience",
    desc: "This is the third banner with another description.",
  },
];

import React, { useEffect, useState } from 'react'

const Banner = () => {
  const [current , setCurrent] = useState(0) 

  useEffect(()=>{
    const interval = setInterval(() => {
      setCurrent((current)=>(current+1) % banners.length);
    }, 6000);
    return ()=> clearInterval(interval);
  },[])

  const back = () =>{
    setCurrent(current=>(current-1 + banners.length) % banners.length);
  }
  const right = ()=>{
    setCurrent(current=>(current+1) % banners.length)
  }


  return (
    <div className="w-full bg-gray-500 h-screen max-h-[650px] relative">
      <div className="logo">
        {banners.map((banner , index)=>(
          <div key={index} className={`absolute top-0 left-0 h-full w-full transition-opacity ease-out duration-1000 ${index === current ? "opacity-100":"opacity-0"}`}>
           <img src={banner.img}  alt={banner.img} className="h-full w-full object-cover"/>
            <div className="absolute left-5 top-10 flex flex-col items-center justify-center text-white text-center px-4  md:w-1/2 ">
                <div className="wrap_content">
                   <p className="text-4xl md:text-reallyMd !sm:text-reallyXl drop-shadow-lg h1_banner ">{banner.desc}</p>
                   <h1 className="mt-4  max-w-2xl drop-shadow-md p_banner text-reallyLg">{banner.title}</h1>
                </div>
              </div>
          </div>  
        ))}
      </div>

      <button className=" absolute left-5 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded" 
       onClick={back}
      >
        Left
      </button>

      <button onClick={right} className="absolute right-5 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded">
      Right
      </button>



      {/* dot */}
      <div className="dot absolute bottom-5 left-1/2  flex gap-3 ">
        {banners.map((_,idx)=>(
          <span key={idx} className={`w-3 h-3 rounded-full cursor-pointer ${idx === current ? "bg-white":"bg-slate-400"}`} onClick={()=>setCurrent(idx)}></span>
        ))}

      </div>
    </div>
  )
}

export default Banner
