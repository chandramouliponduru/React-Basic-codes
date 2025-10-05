import React, { useEffect, useState } from 'react'

const StateMgm = () => {

    //Applied stateMgm
    const [city, setCity] = useState("Hyderabad");

    //Applied condition for managing state(If we will use setState more than 1 then will get infinite loop 
    // exception for overcome this issue apply useEffect)

    useEffect(()=>{
            if(city === "Hyderabad"){
               setCity("Bangalore")
            }
            else{
            setCity("Srikakulam")
            }
    },[])
    //Here empty array means that dependency for state, Advantage is also there if we will pass
    //state inside empty array then state will monitor

  return (
    <div>
      <h3>I live in {city}</h3>
    </div>
  )
}

export default StateMgm
