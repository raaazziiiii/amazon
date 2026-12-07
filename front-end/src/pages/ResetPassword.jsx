import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const { backendUrl } = useContext(ShopContext);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        if (password !== confirmPassword) {
            toast.error('The passwords do not match.');
            return;
        }

        setSubmitting(true);
        try {
            const response = await axios.post(`${backendUrl}/api/user/reset-password/${token}`, { password });
            if (!response.data.success) {
                toast.error(response.data.message);
                return;
            }

            toast.success(response.data.message);
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Could not reset your password. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={onSubmit} className='flex w-[90%] flex-col items-center gap-4 m-auto mt-14 text-butter sm:max-w-96'>
            <div className='inline-flex items-center gap-2 mb-2 mt-10'>
                <h1 className='prata-regular text-3xl'>Choose a new password</h1>
                <hr className='border-none h-[1.5px] w-8 bg-butter' />
            </div>
            <p className='text-center text-sm text-butter/70'>Use at least 8 characters. This reset link can only be used once.</p>
            <input
                type='password'
                autoComplete='new-password'
                minLength={8}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className='w-full border border-butter bg-transparent px-3 py-2 text-butter outline-none'
                placeholder='New password'
            />
            <input
                type='password'
                autoComplete='new-password'
                minLength={8}
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className='w-full border border-butter bg-transparent px-3 py-2 text-butter outline-none'
                placeholder='Confirm new password'
            />
            <button type='submit' disabled={submitting} className='explore-jobs-btn mt-4 rounded-full px-10 py-3 font-light disabled:opacity-60'>
                {submitting ? 'Updating...' : 'Update password'}
            </button>
        </form>
    );
};

export default ResetPassword;