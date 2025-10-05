import React, { useState } from 'react'

const ClickEvent = () => {

    //Applied State Mgm
    const [number,setNumber] = useState(0);

    const increament = () => {
        setNumber(number + 1)
    }

    const decrement = () => {
        if(number>1){
            setNumber(number - 1)
        }
    }

    const reset = () => {
        setNumber(0)
    }

  return (
    <div>
        <h1>{number}</h1>
        <button onClick={increament}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
    </div>
  )
}

export default ClickEvent