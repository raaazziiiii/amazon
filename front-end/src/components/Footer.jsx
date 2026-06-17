import React from 'react'
import { assets } from '../assets/asset'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div className='self-start flex flex-col gap-0'>
                    <img src={assets.logo} className='w-45 -mt-12 -mb-2 sm:-mt-14 md:-mt-16 lg:-mt-20' alt="" />
                    <p className='w-full md:w-2/3 text-gray-600 mt-0'>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Saepe cumque maxime necessitatibus consectetur esse facere porro tempore</p>

                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy</li>
                    </ul>
                </div>
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>

                        <li>+1-234-567-8902</li>
                        <li>contact raazideen90@gmail.com</li>
                    </ul>
                </div>

            </div>
            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2026@forever.com - All Right Reserved.</p>
            </div>
        </div>


    )
}

export default Footer
