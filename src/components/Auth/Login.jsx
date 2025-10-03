import React, { useState } from 'react'

const Login = ({handlelogin}) => {
  
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")

    const submithandler = (e) => {
       e.preventDefault()
       handlelogin(email,password)
       setemail("")
       setpassword("")
    }

  return (
    <div className='flex h-screen w- w-screen items-center justify-center'>
        <div className='border-2 rounded-xl border-emerald-600 p-20'>

            <form onSubmit={submithandler} className='flex flex-col items-center justify-center'>
                <input
                value={email}
                onChange={(e) => setemail(e.target.value)}
                 required className=' outline-none bg-transparent placeholder:text-gray-400 border-2 border-emerald-600 text-xl py-3 px-5 rounded-full' type="email" placeholder='Enter your email' 
                 />
                <input 
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                required className=' outline-none bg-transparent placeholder:text-gray-400 border-2 border-emerald-600 text-xl py-3 px-5 mt-4 rounded-full' type="password" placeholder='Enter password' 
                />
                <button className='text-white outline-none  placeholder:text-white  bg-emerald-600 text-xl py-3 px-5 mt-4 rounded-full'>Login</button>
            </form>

        </div>

    </div>
  )
}

export default Login