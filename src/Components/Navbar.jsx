import React from 'react'

const Navbar = () => {
  return (
    <div className="w-full h-16 flex items-center">
      <nav className="flex justify-between items-center w-full h-16 px-10 py-4">

        <div className="w-40 absolute top-0 left-0 opacity-80 text-[#322E2E] flex flex-col justify-center items-center">
          <img src="/Nike logo.png" alt="Nike Logo" />
        </div>

        <ul className="flex gap-16 text-white text-lg font-semibold ml-auto">
          <li className="hover:text-amber-300 cursor-pointer">Home</li>
          <li className="hover:text-amber-300 cursor-pointer">Collection</li>
          <li className="hover:text-amber-300 cursor-pointer">About Us</li>
          <li className="hover:text-amber-300 cursor-pointer">Contact</li>
        </ul>

      </nav>
    </div>
  )
}

export default Navbar