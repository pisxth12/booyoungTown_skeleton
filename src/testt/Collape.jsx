import React, { useState } from 'react'

const Collape = () => {
  const [isOpen , setIsOpen] = useState(false)
  const click = ()=>{
       setIsOpen(!isOpen)
  }

  return (
    <center className='bg-gray-500 h-screen'>
      <div className="list-contetn border-2 w-1/2">
        
        <div onClick={click} className="list" id='mian_list'>main list</div>
       {isOpen && (
         <div className="child_list">
          <div className="list border-2">child</div>
          <div className="list border-2">child</div>
        </div>
       )}


      </div>
      
      
    </center>
  )
}

export default Collape
