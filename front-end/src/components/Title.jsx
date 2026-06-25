import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const Title = ({ text1, text2 }) => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <div ref={ref} className={`reveal-text ${isVisible ? 'visible' : ''} inline-flex gap-2 items-center mb-3`}>
      <p className='text-butter/70'>{text1} <span className='text-butter font-medium'>{text2}</span></p>
      <p className='w-8 sm:w-12 h-[1px] sm:h-[2px] bg-butter'></p>
    </div>
  )
}

export default Title
