import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col items-center justify-center fixed bottom-0 w-full'>
            <div>
                <div className='logo font-bold text-2xl'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/ &gt;</span>

                </div>
            </div>

            <div className='flex items-center justify-center'>
                Created with <img className='mx-2 w-10' src="/icons/heart.png" alt="" /> by Zenith
            </div>
        </div>
    )
}

export default Footer
