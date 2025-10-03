import React, { useState } from 'react'

const Header = (props) => {
  const logoutUser = () => {
    localStorage.setItem("loggedInuser","")
    props.changeUser("")
  }

  let username = "Vipin"  
  if (props.data) {
    username = props.data.firstName 
  }
 
  return (
    <div className='flex items-end justify-between'> 
        <h1 className='text-2xl font-medium'>Hello <br/> <span className='text-3xl font-semibold'>{username}</span></h1>
        <button onClick={logoutUser} className='bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm'>Logout</button>
    </div>
  )
}

export default Header