import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
      <div className=' mycontainer flex justify-between px-4 py-6 h-10 items-center'>

        <div className='logo font-bold text-2xl'>
          <span className='text-green-500'>&lt;</span>
          Pass
          <span className='text-green-500'>OP/ &gt;</span>

        </div>
        {/* <ul className='flex gap-4'>
          <a className='hover:font-bold' href="/">Home</a>
          <a className='hover:font-bold' href="#">About</a>
          <a className='hover:font-bold' href="#">Contact</a>
        </ul> */}

        <button className='text-white bg-green-700 rounded-full flex items-center justify-between my-5'>
          <img className='invert w-10 p-1' src="/icons/github.svg" alt="" />
          <span className='font-bold px-2'>GitHub</span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
