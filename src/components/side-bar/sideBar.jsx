import React from 'react'
import collegeLogo from '../../assets/collegeLogo.png'

const SideBar = () => {
  return (
    <>
      <div className='relative z-50 w-2xs min-h-[100vh] bg-secondary-30 border-r border-white'> 
        <img src={collegeLogo} alt="college logo" className='h-[100px]'/>

        <ul>
            
        </ul>
      </div>
    </>
  )
}

export default SideBar
