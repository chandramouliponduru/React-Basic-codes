import React from 'react'

const sampleArray = ["Chandu","Webdeveloper",true,26, {role:"teamlead"}]

const SampleArray = () => {
  return (
    <div>
      {sampleArray[0]}

      <h2>{sampleArray[3]} is a aligning</h2>
      <h3>My age is {sampleArray[3]}</h3>
      <div>
        
      </div>
    </div>
  )
}

export default SampleArray
