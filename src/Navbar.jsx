import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='w-full bg-white px-8 py-4 shadow-sm'>
        <div className='flex items-center justify-between'>
            {/* LOGO */}
            <div className='text-2xl font-bold text-black cursor-pointer'>
                YAK TRADING
            </div>
            {/* OR LOGO IMAGE */}

            <div className='flex gap-4'>
                <button className=' px-4 py-2 rounded-md font-semibold hover:bg-lime-200 hover:text-blue-600 cursor-pointer'>Login</button>
                <button className='bg-blue-600 text-white font-semibold px-4 py-2 rounded-md cursor-pointer'>Get Started</button>
            </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
