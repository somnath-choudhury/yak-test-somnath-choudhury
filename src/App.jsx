import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import { Star, TrendingUp } from 'lucide-react'

function App() {

  return (
    <>
      <Navbar />
     <section className='w-full bg-white px-8 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between'>

      {/* LEFT SECTION */}
      <div className='max-w-xl space-y-6'>
         <span className='text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full'>India's #1 Trading Platform
        </span>

        <h1 className='text-6xl font-bold '>Master the Art of <span className='text-blue-600'>Trading</span></h1>

        <p className='text-gray-600 text-lg'>Join 30,000+ traders who've transformed their trading journey. Learn from mentors with 9+ years of market expertise.</p>

        <div className='flex gap-4'>
          <button className='bg-blue-600 rounded-md text-white px-6 py-3 cursor-pointer'>Start Learning Now</button>
          <button className='bg-white rounded-md text-black px-6 py-3 border-2 border-gray-400 cursor-pointer hover:border-blue-400'>View Programs Now</button>
        </div>

        <div className='flex gap-8 mt-6'>
          <div>
            <h2 className='text-2xl font-bold'>30,000+</h2>
            <p className='text-gray-400 text-sm'>Active Students</p>
          </div>
          <div>
            <h2 className='text-2xl font-bold'>9+</h2>
            <p className='text-gray-400 text-sm'>Years of Experience</p>
          </div>
          <div>
            <h2 className='text-2xl font-bold'>500+</h2>
            <p className='text-gray-400 text-sm'>Live Lessons</p>
          </div>
          
        </div>
      </div>

      {/* RIGHT SECTION */}

      <div className='relative mt-12 bg-white p-6 w-full max-w-sm'>

        <div className='absolute top-2 right-4 bg-white shadow-xl px-3 py-1.5 rounded-full flex items-center gap-1'>
          <span className='text-blue-600 font-bold text-sm flex'><Star size={20}/><Star size={20}/><Star size={20}/><Star size={20}/><Star size={20}/></span>
          <span className='text-black font-bold text-md'>4.9/5</span>
        </div>
        <img
        src='test-image.jpg'
        alt='test-image'
        className='w-100 h-100 rounded-xl mx-auto mb-4 object-cover'
        />
        
        <div className='absolute -bottom-1 left-4 bg-white shadow-lg px-4 py-2 rounded-xl flex items-center gap-2 border'>
          <span className='text-green-600 text-xl'><TrendingUp color="#0fe61d" /></span>
          <div>
            <p className='text-sm font-semibold'>Live Trading</p>
            <p className='text-xs text-gray-600'>500+ Sessions</p>
          </div>
        </div>
        
      </div>
     </section>
    </>
  )
}

export default App
