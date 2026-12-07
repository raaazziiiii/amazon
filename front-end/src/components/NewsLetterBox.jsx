import React from 'react'

const NewsLetterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
  }

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-butter'>Subscribe now & get 20% off</p>
      <p className='text-butter/70 mt-3'>
        Get new arrivals, seasonal edits, and subscriber-only offers in your inbox.
      </p>
      <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border border-butter/30 pl-3'>
        <input className='w-full sm:flex-2 outline-none bg-transparent text-butter placeholder-butter/50' type="email" placeholder='Enter your email' required></input>
        <button type='submit' className='bg-butter text-deepgreen text-xs px-10 py-3 font-medium hover:bg-butter/80'>SUBSCRIBE</button>
      </form>
    </div>
  )
}

export default NewsLetterBox

