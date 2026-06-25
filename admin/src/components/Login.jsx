import React from 'react';
import { useState } from 'react';
import axios from 'axios';
import { backendUrl } from '../config';

const Login = ({ setToken }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(backendUrl + '/api/user/admin', { email, password })
            if (response.data.success) {
                setToken(response.data.token);
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.error(error);
            alert('An error occurred. Please try again.');
        }
    }


    return (
        <div className='min-h-screen flex items-center justify-center w-full bg-deepgreen'>
            <div className='bg-deepgreen border border-butter/30 shadow-md rounded-lg px-8 py-6 max-w-md'>
                <h1 className='logo-text text-2xl text-butter mb-4'>GLACÉ ADMIN</h1>
                <form onSubmit={onSubmitHandler} >
                    <div className='mb-3 min-w-72'>
                        <p className='text-sm font-medium text-butter mb-2'>Email Address</p>
                        <input onChange={(e) => setEmail(e.target.value)} value={email} className='rounded-md w-full px-3 py-2 border border-butter/40 bg-butter/10 text-butter placeholder-butter/50 outline-none' type='email' placeholder='your@email.com' required />
                    </div>
                    <div className='mb-3 min-w-72'>
                        <p className='text-sm font-medium text-butter mb-2'>Password</p>
                        <input onChange={(e) => setPassword(e.target.value)} value={password} className='rounded-md w-full px-3 py-2 border border-butter/40 bg-butter/10 text-butter placeholder-butter/50 outline-none' type='password' placeholder='Enter your password' required />
                    </div>
                    <button className='mt-2 w-full py-2 px-4 rounded-md text-deepgreen bg-butter font-medium hover:bg-butter/80 transition' type='submit'>Login</button>
                </form>
            </div>

        </div>
    )
}

export default Login
