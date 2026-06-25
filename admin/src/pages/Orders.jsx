import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { backendUrl, currency } from '../App';
import { toast } from 'react-toastify';
import { assets } from '../assets/admin_assets/assets';

const Orders = ({ token }) => {
    const [orders, setOrders] = useState([]);

    const fetchAllOrders = async () => {
        if (!token) return;
        try {
            const response = await axios.post(
                backendUrl + '/api/order/list',
                {},
                { headers: { token } }
            );
            if (response.data.success) {
                setOrders(response.data.orders.reverse() || []);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Failed to fetch orders');
        }
    };

    const statusHandler = async (event, orderId) => {
        try {
            const response = await axios.post(
                backendUrl + '/api/order/status',
                { orderId, status: event.target.value },
                { headers: { token } }
            );
            if (response.data.success) {
                await fetchAllOrders();
            }
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    useEffect(() => {
        fetchAllOrders();
    }, [token]);

    return (
        <div>
            <h3 className='text-butter text-xl mb-2'>Order Page</h3>
            <div>
                {orders.map((order, orderIndex) => (
                    <div key={orderIndex} className='grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-butter/20 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-butter'>

                        {/* Parcel Icon */}
                        <img className='w-12 invert' src={assets.parcel_icon} alt='' />

                        {/* Items + Address */}
                        <div>
                            <div>
                                {order.items?.map((item, itemIndex) => (
                                    <p key={itemIndex} className='py-0.5'>
                                        {item.name} x {item.quantity} <span>{item.size}</span>
                                        {itemIndex < order.items.length - 1 ? ',' : ''}
                                    </p>
                                ))}
                            </div>
                            <p className='mt-3 mb-2 font-medium'>
                                {order.address?.firstName} {order.address?.lastName}
                            </p>
                            <div>
                                <p>{order.address?.street},</p>
                                <p>{order.address?.city}, {order.address?.state}, {order.address?.pincode || order.address?.pinCode}</p>
                            </div>
                            <p>{order.address?.phone}</p>
                        </div>

                        {/* Order Info */}
                        <div>
                            <p className='text-sm sm:text-[15px]'>Items : {order.items?.length}</p>
                            <p className='mt-3'>Method : {order.paymentMethod}</p>
                            <p>Payment : {order.payment ? 'Done' : 'Pending'}</p>
                            <p>Date : {new Date(order.date).toLocaleDateString()}</p>
                        </div>

                        {/* Amount */}
                        <p className='text-sm sm:text-[15px]'>{currency}{order.amount}</p>

                        {/* Status Dropdown */}
                        <select
                            onChange={(e) => statusHandler(e, order._id)}
                            value={order.status}
                            className='p-2 font-semibold bg-deepgreen border border-butter/30 text-butter rounded'
                        >
                            <option value='Order Placed'>Order Placed</option>
                            <option value='Packing'>Packing</option>
                            <option value='Shipped'>Shipped</option>
                            <option value='Out for delivery'>Out for delivery</option>
                            <option value='Delivered'>Delivered</option>
                        </select>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;