import React from 'react'
import { assets } from '../assets/asset'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div className='self-start flex flex-col gap-0'>
                    <div className='logo-text text-2xl text-butter mb-2'>GLACÉ</div>
                    <p className='w-full md:w-2/3 text-butter/90 mt-0'>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Saepe cumque maxime necessitatibus consectetur esse facere porro tempore</p>

                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>Glacé</p>
                    <ul className='flex flex-col gap-1 text-butter/90'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy</li>
                    </ul>
                </div>
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-butter/90'>

                        <li>+1-234-567-8902</li>
                        <li>contact raaazziiiii14@gmail.com@gmail.com</li>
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
