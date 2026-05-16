import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

function Header() {
  return (
    <div className='flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-10 bg-blue-50'>
      
      {/* ---left side--- */}
      <div className='md:w-1/2 space-y-6'>
        
        <p className='text-3xl md:text-5xl font-bold text-gray-800 leading-tight'>
          Book Appointment <br /> With Trusted Doctors
        </p>

        <div className='flex items-center gap-4'>
          <img src={assets.group_profiles} alt="doctor" className='w-16' />
          
          <p className='text-gray-600'>
            Simply browse through our extensive list of trusted doctors,
            <br />
            schedule your appointment hassle-free.
          </p>
        </div>

        <a
          href="#specialties"
          className='inline-flex items-center gap-2 bg-white text-gray-600 px-8 py-3 rounded-full hover:scale-105 transition'
        >
          Book appointment
          <img src={assets.arrow_icon} alt="arrow" className='w-3' />
        </a>
      </div>

      {/* ---right side--- */}
      <div className='md:w-1/2 mt-10 md:mt-0'>
        <img src={assets.header_img} alt="doctor appointment" className='w-full max-w-md mx-auto' />
      </div>
    </div>
  )
}

export default Header
