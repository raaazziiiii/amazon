import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/asset'
import NewsLetterBox from '../components/NewsLetterBox'
import { useScrollReveal } from '../hooks/useScrollReveal'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt='' />

        <ContactInfo />

      </div>
      <NewsLetterBox />

    </div>
  )
}

const ContactInfo = () => {
  const [infoRef, infoVisible] = useScrollReveal()
  return (
    <div ref={infoRef} className={`reveal-text ${infoVisible ? 'visible' : ''} flex flex-col justify-center items-start gap-6`}>
      <p className='font-semibold text-1xl text-butter'>Our Store</p>
      <p className=' text-butter'>54709 Williams Station<br />Suite 350, Washington, USA</p>
      <p className=' text-butter'>Tel: (91+) 124-346-9876 <br /> Email: raaazziiiii14@gamil.com </p>
      <p className='font-semibold text-xl  text-butter'>Careers at Glacé </p>
      <p className=' text-butter'>Learn more about our teamd and job openingsn</p>
      <button className='explore-jobs-btn px-8 py-4 text-sm rounded-full'>Explore Jobs</button>
    </div>
  )
}

export default Contact
