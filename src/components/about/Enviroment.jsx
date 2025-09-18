import React, { useEffect, useState } from 'react';
import './Enviroment.css';
import EviromentUnit from './EviromentUnit';
import EviromentParking from './EviromentParking';
import EviromentField from './EviromentField';

const Enviroment = () => {
  const [isOption, setIsOption] = useState(null);
  useEffect(()=>{
    setIsOption("unit")
  },[])



return(
  <div>
    <div className="option flex justify-center">
      <div className="option_clcik overflow-hidden rounded-ss-3xl rounded-ee-3xl max-w-[300px] w-full flex justify-between h-[80px] items-center">
       <button
           onClick={() => setIsOption("unit")}
              className={`${isOption === 'unit' ? 'bg-black text-white' : 'bg-white text-black'} rounded-ss-3xl px-4 h-full cursor-pointer my-auto flex items-center justify-center w-1/2 text-center border-2 units`}
            >
              Units
            </button>

            <button
              onClick={() => setIsOption("parking")}
              className={`${isOption === 'parking' ? 'bg-black text-white' : 'bg-white text-black'} rounded-ee-3xl px-4 h-full cursor-pointer my-auto flex items-center justify-center w-1/2 text-center border-2 parking`}
            >
              Parking
            </button>

      </div>

    </div>
    <div className="prop">
        <EviromentField setIsOption={setIsOption} isOption={isOption}/>
      </div>
  </div>
)
}

export default Enviroment;
