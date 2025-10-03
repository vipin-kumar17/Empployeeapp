import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import Employeedashboard from './components/Dashboard/Employeedashboard'
import Admindashboard from './components/Dashboard/Admindashboard'
import { Authcontext } from './context/Authprovider'
import { Setlocalstorage } from './utils/LocalStorage'


const App = () => {

// localStorage.clear()
  const [user, setUser] = useState(null)
  const [loggedIndata, setloggedIndata] = useState(null)

  
  const [userData,setUserdata] = useContext(Authcontext)

  
useEffect(() => {
  Setlocalstorage()

 const loggedInuser = localStorage.getItem('loggedInuser')

 if(loggedInuser){
 const userData = JSON.parse(loggedInuser)
 setUser(userData)
 setloggedIndata(userData.data || null)

 }

}, [])



  const handlelogin = (email , password) => {

    if (email == "admin@me.com" && password == "123"){
      const adminUser = { role: "admin" }
      setUser(adminUser)
      localStorage.setItem('loggedInuser', JSON.stringify({role:'admin'}))
    }  else if(userData){
      const employee = userData.employees.find((e) => email == e.email && e.password == password)
    if(employee){
      const empUser = { role: "employee", data:employee, ...employee }
      setUser(empUser)
      setloggedIndata(employee)
      localStorage.setItem('loggedInuser', JSON.stringify(empUser))
    }
   }   else{
     alert("invalid credential")
   }

  }  

  return (
 <>
{!user ? ( <Login handlelogin={handlelogin} />) : user.role === "admin" ? 
(<Admindashboard changeUser={setUser} />) : (user.role == "employee" ? <Employeedashboard changeUser={setUser} data = {loggedIndata}/> : null ) } 
 </>
  )
}

export default App