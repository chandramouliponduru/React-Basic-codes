import React, { useState } from 'react'
import StateMgm from './StateMgm'

const TernaryOperator = () => {

    const [sampleCondition, setSampleCondition] = useState(true)

  return (
    <div>
        {/* Applied TernaryOperator */}
        {sampleCondition ? <StateMgm/> : "This is false statement"}      
    </div>
  )
}

export default TernaryOperator