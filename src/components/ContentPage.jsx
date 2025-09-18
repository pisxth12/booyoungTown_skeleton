import React from 'react';
import { useLocation } from 'react-router-dom';
import Message from './about/Meassage';
import Factsheet from './about/Factsheed';
import Enviroment from './about/Enviroment';
import Building from './residential/Building'
import BooyoungTownMall from './commercial/BooyoungTownMall';

const pageMap = {
  '/about/message': { 
    banner: 'Message', 
    title: 'Company Message', 
    component: <Message /> 
   },
  '/about/factsheet': {
    banner: 'Factsheet', 
    title: 'Company Factsheet', 
    component: <Factsheet /> 
  },
  '/about/enviroment':{
    banner:"Environment",
    title:"Environment",
    component: <Enviroment/>
  },
  '/residential/building':{
    banner:"Building",
    title:"Building",
    component:<Building/>
  },
  '/commercial/booyoung_town_mall':{
    banner:"Booyoung Town Mall",
    title:"Floor Plan",
    component:<BooyoungTownMall/>
  },
  '/contactUs':{
    banner: "Contact Us",
    title:"More Ways to Connect"
  }

};

const ContentPage = ()=>{

    const location = useLocation();
    const page = pageMap[location.pathname] ||{
      banner:"Welcome",
    title:"Well come",
    // component:"Helleo"

    }
 if (!page) {
    return null
  }

  return (
    <div className='contentPage'>
      <div className="bannerContent relative">
        <img
          src="https://wimg.heraldcorp.com/content/default/2017/06/14/20170614000590_0.jpg"
          className='w-full max-h-[259px] object-cover'
          alt=""
        />
        <div className="textContent top-0 absolute h-full w-full flex items-center justify-center text-white">
          <h1 className='text-reallyX font-bold p-2'>{page.banner}</h1>
        </div>
      </div>

      <div className="titlePageContent h-[200px]">
        <div className="contentTitle flex justify-center items-center h-full text-white">
          <h1 className='text-reallyMd font-medium title_page_h1'>{page.title}</h1>
        </div>
      </div>

      <div className="content_change ">
        {page.component} 
      </div>
    </div>
  );
};

export default ContentPage;
