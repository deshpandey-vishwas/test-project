import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

const navigate = useNavigate()

    return (
        <nav className='flex items-center justify-between p-6'>
            <h2 className='relative text-xl cursor-pointer bg-white' onClick={() => navigate('/')}>
                My App
                <span className='block rounded-full w-4 h-4 bg-linear-to-tl from-blue-600 to-indigo-400 absolute -top-1 -right-4' />
            </h2>

            <div className='space-x-4 border border-gray-100 shadow-sm w-xl text-center p-4 rounded-full'>
                <Link to="/" className='text-neutral-600 hover:text-neutral-800'>home</Link>
                <Link to="/about" className='text-neutral-600 hover:text-neutral-800'>about</Link>
                <Link to="/contact" className='text-neutral-600 hover:text-neutral-800'>contact</Link>
                <Link to="/features" className='text-neutral-600 hover:text-neutral-800'>features</Link>
            </div>


            <button className='bg-linear-to-tl from-purple-600 to-indigo-600 text-gray-100 px-6 py-2 rounded-full cursor-pointer hover:from-indigo-600 hover:to-purple-600 transition-colors'>Get Start
            </button>
        </nav>
    )
}

export default Navbar