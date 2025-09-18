import React from 'react'
import EviromentUnit from './EviromentUnit'
import EviromentParking from './EviromentParking'

const EviromentField = ({setIsOption,isOption}) => {
  return (
    <div>

        {isOption === 'unit' && (
            <EviromentUnit setIsOption={setIsOption}/>
        )}

        {isOption === 'parking' && (
            <EviromentParking setIsOption={setIsOption}/>
        )}
        
      
    </div>
  )
}

export default EviromentField
