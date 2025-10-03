import React, { useContext } from 'react'
import { Authcontext } from '../../context/Authprovider'

const Alltask = () => {

  const [userData,setUserdata] = useContext(Authcontext)

  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5  '>
      <div className="bg-red-400 py-2 mb-2 px-4 flex justify-between rounded text-center">
    <h2 className="font-medium flex-1 text-[10px] sm:text-sm md:text-base">Employee Name</h2>
    <h3 className="font-medium flex-1 text-[10px] sm:text-sm md:text-base">New Task</h3>
    <h5 className="font-medium flex-1 text-[10px] sm:text-sm md:text-base">Active Task</h5>
    <h5 className="font-medium flex-1 text-[10px] sm:text-sm md:text-base">Completed</h5>
    <h5 className="font-medium flex-1 text-[10px] sm:text-sm md:text-base">Failed</h5>
  </div>

<div className=' '>
{userData.employees.map((elem , idx) =>{
  return (
<div key={idx} className='border-2 border-emerald-500 py-2 mb-2 px-4 flex justify-between rounded'>
        <h2 className='text-lg font-medium w-1/5'>{elem.firstName}</h2>
        <h3 className='text-lg font-medium w-1/5 text-blue-600'>{elem.taskCount.newTask}</h3>
        <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCount.active}</h5>
        <h5 className='text-lg font-medium w-1/5 text-green-600'>{elem.taskCount.completed}</h5>
        <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskCount.failed}</h5>
        </div>
  )
})}
</div>

        

    </div>
  )
}

export default Alltask