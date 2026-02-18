import React from 'react'

const Hero = ({message}) => {

    return (
        <div className='flex items-center justify-center flex-col gap-4 min-h-80 mt-8'>
            <h1 className='text-6xl text-neutral-700'>{message}</h1>
               <p className='max-w-xl text-center'>This is a dummy Home component created for testing purposes in the application. It showcases placeholder content to verify layout, styling, and responsiveness during development.</p>

            <button className='bg-linear-to-tl from-purple-600 to-indigo-600 text-gray-100 px-6 py-2 rounded-full cursor-pointer hover:from-indigo-600 hover:to-purple-600 transition-colors mt-6'>Get Started
            </button>
        </div>
    )
}

export default Hero