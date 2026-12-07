import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div className='self-start flex flex-col gap-0'>
                    <div className='logo-text text-2xl text-butter mb-2'>GLACÉ</div>
                    <p className='w-full md:w-2/3 text-butter/90 mt-0'>
                        Thoughtfully selected clothing for everyday moments, bringing comfort and considered style to your wardrobe.</p>

                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>Glacé</p>
                    <ul className='flex flex-col gap-1 text-butter/90'>
                        <li><Link to='/'>Home</Link></li>
                        <li><Link to='/about'>About Us</Link></li>
                        <li>Delivery</li>
                        <li>Privacy</li>
                    </ul>
                </div>
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-butter/90'>

                        <li><Link to='/contact' className='hover:text-butter'>Contact our team</Link></li>
                    </ul>
                </div>

            </div>
            <div>
                <hr className='border-butter/30' />
                <p className='py-5 text-sm text-center text-butter/80'>Copyright 2026@Glacé.com - All Right Reserved.</p>
            </div>
        </div>


    )
}

export default Footer
