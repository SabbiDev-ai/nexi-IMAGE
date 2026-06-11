import React from 'react'

const page = () => {
  return (
    <>
    <div className='container mx-auto'>
  <ul className='flex gap-4 item-center justify-center mt-4 bg-teal-500 p-4 rounded-lg'>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/">Home</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/contact">Contact</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/services">Services</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/category">Category</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/about">About</a>
    </li>
  </ul>
</div>

    <div>
        <h1>Contact Us</h1>
    </div>
    </>
  )
}

export default page
