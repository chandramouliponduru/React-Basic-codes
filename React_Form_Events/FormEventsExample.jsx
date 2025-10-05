//Form Events in React
import React, { useState } from 'react'

const FormEventsExample = () => {

    //Applied Statemgm
    const [userName,setUserName] = useState("")

    const [newUserDetails, setNewUserDetails] = useState()

    const getUserName = (event) => {
      console.log(event.target.value)
    }

    const userDetails = (e) => {
      e.preventDefault()
      setNewUserDetails(userName)
    }

  return (
    <section className='formSection'>
        <h2>Hello, {newUserDetails}</h2>
        <div className='inputDiv'>
          <form onSubmit={userDetails}>
            <input type="text" placeholder='Enter your name' onChange={getUserName} />
            <br/>
            <button className='submitBtn' type='submit'>Submit</button>
          </form>
        </div>
    </section>
  )
}

export default FormEventsExample
