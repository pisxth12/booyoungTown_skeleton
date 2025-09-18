import React from 'react';

const Banner = () => {
  return (
    <div className="banner relative bg-red-500 w-full">
      {/* Background image */}
      <img 
        className="w-full h-full object-cover absolute top-0 left-0" 
        src="https://www.themallcompany.com/wp-content/uploads/2020/03/Bouyoung-Town.jpg" 
        alt="Bouyoung Town" 
      />
      

      {/* Overlay info */}
      <div className="info relative z-10 p-6">
        <div className="title  w-full mb-10 font-bold text-white">

        <h1 className='text-center text-reallyMd sm:text-reallyX md:text-reallyXl'>Unit Type</h1>
        <p className='text-center'>A Perfect resting Space</p>
      </div>
        
        {/* 3 Boxes */}
        <div className="flex flex-wrap gap-6 justify-center mb-8">
          <div className="box h-[350px] w-[300px] rounded-ss-3xl rounded-ee-3xl border-2  ">
            <div className="desc">
                <h5>1 Bedroom</h5>
                <p>- 65.64 m 2</p>
                <p>- 568 Units</p>
                <p>- A Perfect resting space</p>
                <img className='w-[50%]' src="https://booyoungtown.com/photos/article_page_ads/173051862717292459491729243399Unit_2-8_(1).png" alt="" />
            </div>

          </div>
          <div className="box h-[350px] w-[300px] rounded-ss-3xl rounded-ee-3xl border-2  "></div>
          <div className="box h-[350px] w-[300px] rounded-ss-3xl rounded-ee-3xl border-2  "></div>
        </div>

        {/* Long text content */}
        
      </div>
    </div>
  );
}

export default Banner;
