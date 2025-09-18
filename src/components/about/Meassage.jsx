import React from 'react'

const Meassage = () => {
  return (
    <div className='message m-10 lg:flex w-100 gap-5'>
      <div className="left_content lg:w-1/2 ">
        <div className="title text-reallyMd lg:text-reallyX">
          <h1 className=' font-bold font-sans'>Enjoy your ideal life in a </h1>
          <h1  className=' font-bold font-sans'>luxurious condominium!!</h1>
        </div>
        <div className="decrip_cotent text-slate-700 mt-5 mb-5">
          <p className='text-lg '>Booyoung Town, the new center of Phnom Penh and a vibrant new city, is the ideal living center for the expat community living and working in Phnom Penh and Phnom Penh citizens in the global</p>
          <br />
          <br />
          <p className='text-lg'>Booyoung Town is located 5 minutes by car along the Russian Road to Phnom Penh International Airport, 1 minute to Royal Phnom Penh Hospital, and 10 minutes to AEON Mall Sen Sok and Makro.</p>
        </div>
      </div>
      <div className="right_content lg:w-1/2">
        <img src="https://booyoungtown.com/photos/article/1728373393_1_map_1_(3).png" alt="" />
      </div>
    </div>
  )
}

export default Meassage
