import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// adding export so that we can access it in any other components
export const ShopContext = createContext();

const ShopContextProvider = (props) => {


    const currency = '$';
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const Navigate = useNavigate();

    const logout = () => {
        setToken('');
        localStorage.removeItem('token');
        Navigate('/login');
    }

    const [orders, setOrders] = useState(() => {
        try {
            const stored = localStorage.getItem('orders');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Failed to read persisted orders:', error);
            return [];
        }
    });
    const [products, setProducts] = useState([]);



    const addCart = async (itemId, size) => {

        if (!size) {
            toast.error('Select Product Size');
            return;
        }


        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;

            }
        }
        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }

        setCartItems(cartData);




        if (token) {
            try {
                await axios.post(backendUrl + '/api/cart/add', { itemId, size }, { headers: { Authorization: `Bearer ${token}` } });
            } catch (error) {
                console.error(error);
                toast.error('Failed to add item to cart');
            }
        }
    }


    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item];

                    }
                } catch (error) {

                }
            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId, size, quantity) => {
        let cartData = structuredClone(cartItems);

        cartData[itemId][size] = quantity;

        setCartItems(cartData);

        if (token) {
            try {
                await axios.post(backendUrl + '/api/cart/update', { itemId, size, quantity }, { headers: { Authorization: `Bearer ${token}` } });
            } catch (error) {
                console.error(error);
                toast.error('Failed to update cart');
            }
        }
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items);
            if (!itemInfo) continue;
            for (const size in cartItems[items]) {
                try {
                    if (cartItems[items][size] > 0) {
                        totalAmount += itemInfo.price * cartItems[items][size];
                    }
                } catch (error) {
                    console.error(error);
                }
            }
        }
        return totalAmount;
    };

    const placeOrder = () => {
        const orderItems = [];
        for (const productId in cartItems) {
            const sizes = cartItems[productId];
            const productInfo = products.find((product) => product._id === productId);
            if (!productInfo) continue;

            for (const size in sizes) {
                const quantity = sizes[size];
                if (!quantity || quantity <= 0) continue;
                orderItems.push({
                    ...productInfo,
                    size,
                    quantity,
                    orderDate: Date.now(),
                    orderId: `${productId}-${size}-${Date.now()}`,
                });
            }
        }

        if (orderItems.length === 0) {
            toast.error('Your cart is empty. Add items before placing an order.');
            return;
        }

        setOrders(prev => [...prev, ...orderItems]);
        setCartItems({});
        toast.success('Order placed successfully');
    };

    const getProductsData = async () => {
        try {
            console.log("backendUrl:", backendUrl);

            const response = await axios.get(backendUrl + "/api/product/list")
            console.log("API response:", response.data)

            if (response.data.success) {
                setProducts(response.data.products)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error(error);
            toast.error(error.message)
        }
    }

    const getUserCart = async (token) => {
        try {
            const response = await axios.post(backendUrl + "/api/cart/get", {}, { headers: { Authorization: `Bearer ${token}` } });

            if (response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to fetch cart');
        }
    }

    useEffect(() => {
        getProductsData()
    }, [])

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        if (!token && storedToken) {
            setToken(storedToken);
            getUserCart(storedToken);
        } else if (token) {
            getUserCart(token);
        }
    }, [token])


    const value = {
        currency, delivery_fee,
        products, search, setSearch, showSearch, setShowSearch,
        cartItems, setCartItems, addCart, orders, placeOrder,
        getCartCount, updateQuantity,
        getCartAmount, Navigate, backendUrl,
        setToken, token, logout
    }

    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders])

    useEffect(() => {
        console.log(cartItems)
    }, [cartItems])

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;