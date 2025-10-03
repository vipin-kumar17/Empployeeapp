import React from 'react'
import Accepttask from './Accepttask'
import Newtask from './Newtask'
import Completetask from './Completetask'
import Failedtask from './Failedtask'

const Tasklist = ({ data }) => {
  return (
    <div id='tasklist' className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full mt-10'>

      {data.tasks.map((elem, idx) => {
        if (elem.newTask) {
          return <Newtask key={idx} data={elem} />
        }
        else if (elem.completed) {
          return <Completetask key={idx} data={elem} />
        }
        else if (elem.failed) {
          return <Failedtask key={idx} data={elem} />
        }
        else {
          return <Accepttask key={idx} data={elem} />
        }
      })}



    </div>
  )
}

export default Tasklist