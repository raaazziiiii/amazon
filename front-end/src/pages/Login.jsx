import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react';

const Login = () => {

  const [currentState, setCurrentState] = useState('signup');
  const [resetMessage, setResetMessage] = useState('');
  const { token, setToken, Navigate, backendUrl } = useContext(ShopContext)

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (currentState === 'forgot') {
        const response = await axios.post(backendUrl + '/api/user/forgot-password', { email });
        if (response.data.success) {
          setResetMessage(response.data.message);
        } else {
          toast.error(response.data.message);
        }
      } else if (currentState === 'signup') {
        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
          toast.success('Account created!')
          Navigate('/')
        } else {
          toast.error(response.data.message)
        }

      } else {
        const response = await axios.post(backendUrl + '/api/user/login', { email, password })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
          toast.success('Logged in!')
          Navigate('/')
        } else {
          toast.error(response.data.message)
        }
      }

    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    if (token) {
      Navigate('/')
    }
  }, [token, Navigate])

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-butter'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState === 'signup' ? 'Create account' : currentState === 'forgot' ? 'Reset password' : 'Sign in'}</p>
        <hr className='border-none h-[1.5px] w-8 bg-butter' />
      </div>

      {currentState === 'signup' && <input onChange={(e) => setName(e.target.value)} value={name} type='text' className='w-full px-3 py-2 border border-butter' placeholder='Name' autoComplete='name' required />}
      <input onChange={(e) => { setEmail(e.target.value); setResetMessage(''); }} value={email} type='email' className='w-full px-3 py-2 border border-butter' placeholder='Email' autoComplete='email' required />
      {currentState !== 'forgot' && <input onChange={(e) => setPassword(e.target.value)} value={password} type='password' className='w-full px-3 py-2 border border-butter' placeholder='Password' autoComplete={currentState === 'signup' ? 'new-password' : 'current-password'} minLength={8} required />}
      {resetMessage && <p role='status' className='w-full text-sm text-butter/80'>{resetMessage}</p>}
      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        {currentState === 'login' && <button type='button' onClick={() => { setCurrentState('forgot'); setResetMessage(''); }} className='auth-switch-button'>Forgot your password?</button>}
        {currentState === 'signup' && <button type='button' onClick={() => setCurrentState('login')} className='auth-switch-button'>Sign in</button>}
        {currentState === 'login' && <button type='button' onClick={() => setCurrentState('signup')} className='auth-switch-button'>Create account</button>}
        {currentState === 'forgot' && <button type='button' onClick={() => { setCurrentState('login'); setResetMessage(''); }} className='auth-switch-button'>Back to sign in</button>}
      </div>
      <button className='auth-submit-button explore-jobs-btn font-light px-10 py-3 mt-4 rounded-full' type='submit'>{currentState === 'forgot' ? 'Email reset link' : currentState === 'login' ? 'Sign in' : 'Create account'}</button>
    </form>
  )
}

export default Login
