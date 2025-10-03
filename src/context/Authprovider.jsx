import React, { createContext, useEffect, useState } from 'react'
import { Getlocalstorage, Setlocalstorage } from '../utils/LocalStorage'

export const Authcontext = createContext()


const Authprovider = ({children}) => {
  
const [userdata, setUserdata] = useState()

useEffect(() => {
  Setlocalstorage()
const {employees,admin} = Getlocalstorage()
setUserdata({
  employees: employees,
  admin: admin
})

}, [])


  return (
    <div>
        <Authcontext.Provider value={[userdata,setUserdata]}>
            {children}
        </Authcontext.Provider>
    </div>
  )
}

export default Authprovider