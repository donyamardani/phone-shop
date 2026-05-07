import React from 'react'
import { href } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
export default function NotFound() {
  const navigate=useNavigate()
  return (
    <div className='flex flex-col items-center justify-center mt-6'>
      <h1 className='text-6xl font-bold text-gray-800'>404</h1>
      <p className='mt-2 text-gray-500 '>Sory,The Page Not Found</p>
      <button onClick={()=>navigate(-1)} href="/" className='bg-teal-500 rounded-full mt-6 font-semibold text-white p-2 px-3 hover:bg-teal-600 rtansition '>Go Back Home</button>
    </div>
  )
}
