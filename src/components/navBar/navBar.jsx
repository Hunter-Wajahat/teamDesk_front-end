import React from 'react'

const Navbar = () => {
  const currentDate = new Date()
  return (
    <>
      <nav className=' h-[90px] bg-secondary-30 flex justify-end gap-5 text-white fixed w-screen items-center pr-5'>
        {/* <h1 className='font-bold text-2xl'>TeamDesk</h1> */}
        <div className='font-medium text-2xl ' >{currentDate.toDateString().split(" ").join(', ')}</div>

        
      </nav>
    </>
  )
}

export default Navbar
