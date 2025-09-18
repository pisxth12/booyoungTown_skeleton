import React from 'react'

const featureList = [
    {
        icon : <i className="fa-solid fa-cart-shopping"></i>,
        title: "Booyoung Town Mall",
        desc:"Over 45,000m2 of large commercial area where you can enjoy a convenient one-stop life style."
    },
    {
        icon:<i className="fa-solid fa-dumbbell"></i>,
        title:"Large Sports Center",
        desc:"Experience our wellness and spacious sports center, featuring a rejuvenating swimming pool, spa, sauna, gym, and indoor golf range."
    },
    {
        icon:<i className="fa-solid fa-graduation-cap"></i>,
        title:"Premium Education",
        desc:"WOOJEONG CAMBODIA SCHOOL has 125 classrooms including daycare center, kindergarten, elementary, middle, and high school"
    },
    {
        icon: <i className="fa-solid fa-square-parking"></i>,
        title:"Pleasant Parking Space",
        desc:"Convenient and Spacious parking area with one designated parking spot per unit."

    },
    {
        icon:<i className="fa-solid fa-tree"></i>,
        title:"Central Garden",
        desc:"Everthing here is designed for your well-being, feel the nature and refreshment."
    },
    {
        icon:<i className="fa-solid fa-building-columns"></i>,
        title:"Korean Life Style",
        desc:"Experience the charm of modern Korean design in a condo that perfectly blends comfort and coziness."
    }
]
const Feature = () => {
  return (
    <div className='md:max-h-[599px] my-9 flex justify-center items-center'>
  <div className="wrap w-full max-w-6xl p-5">
    <div className="feature grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
      {featureList.map((feature,index) => (
        <div key={index} className='feature-section p-4'>
          <div className="feature-card flex items-center h-[140px]">
            <div className="icon p-5">
              <p className='text-reallyX'>{feature.icon}</p>
            </div>
            <div className="feature-info mx-5 sm:mx-auto ">
              <h3 className='text-xl font-bold mt-2 py-2'>{feature.title}</h3>
              <p className='text-smallest mt-1 text-gray-400'>{feature.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>


  )
}

export default Feature
