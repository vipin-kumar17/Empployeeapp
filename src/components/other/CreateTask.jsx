import React, { useContext, useState } from 'react'
import { Authcontext } from '../../context/Authprovider'


const CreateTask = () => {

  const [userData,setUserdata] = useContext(Authcontext)
  
  const [tasktitle, settasktitle] = useState("")
  const [date, setdate] = useState("")
  const [assign, setassign] = useState("")
  const [category, setcategory] = useState("")
  const [desc, setdesc] = useState("")

  const [newTask, setnewtask] = useState({})

  const submitHandler = (e) => {
     e.preventDefault()

   const task = {
    taskTitle: tasktitle,
    taskDate: date,
    category,
    taskDescription: desc,
    active: false,
    newTask: true,
    failed: false,
    completed: false
  }

    const data = userData.employees

    data.forEach((elem) => {
      if(assign == elem.firstName){
      elem.tasks.push(task)
      elem.taskCount.newTask = elem.taskCount.newTask+1
      }
    });

   setUserdata({...userData , employees:data})

     settasktitle("")
     setdate("")
     setassign("")
     setcategory("")
     setdesc("")
  }


  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
    <form onSubmit={(e) => {
   submitHandler(e)
    }} 
    className='flex flex-wrap w-full items-start justify-between'>

    <div className='w-1/2'>

     <div>
      <h3 className='text-sm text-gray-300 mb-0.5'>Task Tittle</h3>
      <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
      type="text"
      placeholder='Make a UI'
      value={tasktitle}
      onChange={(e) => settasktitle(e.target.value)}
       />
      </div>

      <div>
     <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
      <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
      type="Date" 
      value={date}
      onChange={(e) => setdate(e.target.value)}
      />
     </div>

     <div>
     <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
      <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
      type="text"
      placeholder='employee name'
      value={assign}
      onChange={(e) => setassign(e.target.value)}
      />
     </div>

     <div>
     <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
      <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
      type="text"
      placeholder='design, dev, etc'
      value={category}
      onChange={(e) => setcategory(e.target.value)}
       />
     </div>

    </div>
     
      <div className='w-2/5 flex flex-col items-start'>
      <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
      <textarea className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' 
      name="" 
      id=""
      value={desc}
      onChange={(e) => setdesc(e.target.value)}
      >
    </textarea>
      <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
      </div>
    </form>

  </div>
  )
}

export default CreateTask