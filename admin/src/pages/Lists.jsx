import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../config'
import { toast } from 'react-toastify'
import { currency } from '../App'

const Lists = ({ token }) => {

    const [list, setList] = useState([])

    const fetchList = async () => {
        console.log("fetchList called")           // add this
        console.log("backendUrl:", backendUrl)    // add this
        try {
            const response = await axios.get(`${backendUrl}/api/product/list`)
            console.log("response:", response.data)  // add this
            if (response.data.success) {
                setList(response.data.products);
            }
            else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error(error)
            toast.error(error.message)
        }
    }

    const removeProduct = async (id) => {
        try {
            const response = await axios.post(backendUrl + '/api/product/remove', { id }, { headers: { token } })
            if (response.data.success) {
                toast.success(response.data.message)
                await fetchList();
            } else {
                toast.error(response.data.message)
            }


        } catch (error) {
            console.error(error)
            toast.error(error.message)
        }
    }


    useEffect(() => {
        fetchList()
    }, [])

    return (
        <>
            <p className='mb-2'>All Products List</p>
            <div className='flex flex-col gap-2'>
                {/*-----List Table Title----- */}
                <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-2 px-2 border bg-gray-100 text-sm'>
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b className='text-center'>Action</b>
                </div>
                {/*----Product List---- */}
                {
                    list.map((item, index) => (
                        <div key={index} className='grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-3 px-2 border-b text-sm'>
                            <img className='w-16 h-16 object-cover rounded' src={item.image?.[0] || ''} alt={item.name || 'Product image'} />
                            <div>{item.name}</div>
                            <div>{item.category}</div>
                            <div>{currency}{item.price}</div>
                            <div onClick={()=>removeProduct(item._id)} className='text-center cursor-pointer'>X</div>
                        </div>
                    ))
                }
            </div>

        </>
    )
}

export default Lists
