import React, { useEffect } from 'react'
import collegeLogo from '../../assets/collegeLogo.png'
import { CalendarOff } from 'lucide-react'
import Employee_end from '../employee_endpoints/employee_end'
import HOD_end from '../hod_endpoints/hod_ends'
import HR_end from '../hr_endpoints/hr_endpoints'

const SideBar = () => {

  const uiType = localStorage.getItem("type");



  return (
    <>
      <div className='abslute z-50 w-2xs min-h-[100vh] bg-secondary-30 border-r border-white flex-col flex  gap-y-12 fixed'>
        <div>

          <img src={collegeLogo} alt="college logo" className='h-[100px]' />
        </div>

        <div className=' flex justify-center w-[80%] gap-10'>
  
          {uiType === "employee" ? <Employee_end /> : uiType === "HOD" ? <HOD_end /> : uiType === "HR" ? <HR_end /> : null}
        </div>
      </div>
    </>
  )

}

export default SideBar
