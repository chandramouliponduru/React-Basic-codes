import React from 'react'
import { userData } from './data'
import Template_Literals from './Template_Literals';

console.log(userData);

const players = [
  {
    "Cricket" : "Dhoni",
    "Tennis"  : "Sania",
    "Football": "Kylian",
    "Volleyball" : "Leon"
  }
]

const SampleArray1 = () => {
  return (
    <div>
      {players.map((game)=>{
        return(
          <div>
            <h1>My fav player in cricket is {game.Cricket}</h1>
            <h1>My fav player in tennis is {game.Tennis}</h1>
            <h1>My fav player in football is {game.Football}</h1>
            <h1>My fav player in volleyball is {game.Volleyball}</h1>
            <h2>My fav {players[0].Cricket}</h2>
            <div>
              {userData.map((user)=>{
                return(
                  <div style={{border: "1px solid blue"}}>
                    <h1>{user.email}</h1>
                    <h2>{user.phone}</h2>
                    <h2>{user.address.street}</h2>
                    <h3>{user.address.geo.lat}</h3>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
      <div>
        <Template_Literals/>
      </div>
    </div>
  )
}

export default SampleArray1
