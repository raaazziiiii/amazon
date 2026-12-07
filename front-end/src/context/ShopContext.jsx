import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { products as assetProducts } from "../assets/asset";

const localClothes2Products = new Map(
    assetProducts
        .filter((product) => product._id.startsWith("clothes2-"))
        .map((product) => [product.name, product])
);
const catalogPrices = new Map(
    assetProducts.map((product) => [product.name.toLowerCase(), product.price])
);
catalogPrices.set("premium jacket", catalogPrices.get("premium jackets"));
const fallbackProducts = assetProducts.map((product) => ({
    ...product,
    category: product.category ? product.category[0].toUpperCase() + product.category.slice(1).toLowerCase() : product.category,
    subCategory: product.subCategory ? product.subCategory[0].toUpperCase() + product.subCategory.slice(1).toLowerCase() : product.subCategory,
    bestSeller: product.bestSeller ?? product.bestseller ?? false,
}));

const requestWithRetry = async (request, retries = 2) => {
    for (let attempt = 0; ; attempt += 1) {
        try {
            return await request();
        } catch (error) {
            if (axios.isCancel(error) || error.response || attempt >= retries) {
                throw error;
            }
            await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
        }
    }
};

// adding export so that we can access it in any other components
export const ShopContext = createContext();

const ShopContextProvider = (props) => {


    const currency = '₹';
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
    const [products, setProducts] = useState(fallbackProducts);
    const [wishlist, setWishlist] = useState(() => {
        try {
            const storedWishlist = localStorage.getItem('wishlist');
            const parsedWishlist = storedWishlist ? JSON.parse(storedWishlist) : [];
            return Array.isArray(parsedWishlist) ? parsedWishlist : [];
        } catch (error) {
            console.error('Failed to read saved wishlist:', error);
            return [];
        }
    });

    const toggleWishlist = (product) => {
        setWishlist((current) => current.some((saved) => saved._id === product._id)
            ? current.filter((saved) => saved._id !== product._id)
            : [...current, product]);
    };



    const addCart = async (itemId, size) => {

        if (!token) {
            Navigate('/login');
            return;
        }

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
        if (!token) {
            Navigate('/login');
            return;
        }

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

    const getProductsData = async (signal) => {
        try {
            const response = await requestWithRetry(
                () => axios.get(backendUrl + "/api/product/list", { signal })
            );

            if (response.data.success && response.data.products.length > 0) {
                const sortedProducts = [...response.data.products]
                    .sort((a, b) => (b.date || 0) - (a.date || 0))
                    .map((product) => {
                        const localProduct = localClothes2Products.get(product.name);
                        const localPrice = catalogPrices.get(product.name.toLowerCase());
                        return {
                            ...product,
                            ...(localProduct && {
                                image: localProduct.image,
                                category: localProduct.category,
                                subCategory: localProduct.subCategory,
                            }),
                            ...(localPrice !== undefined && { price: localPrice }),
                        };
                    });
                setProducts(sortedProducts)
            } else if (!response.data.success) {
                toast.error(response.data.message)
            }
        } catch (error) {
            if (axios.isCancel(error)) return;
            console.error(error);
            toast.error(error.message)
        }
    }

    const getUserCart = async (token, signal, retries = 2) => {
        try {
            const response = await axios.post(backendUrl + "/api/cart/get", {}, { headers: { Authorization: `Bearer ${token}` } });

            if (signal?.aborted) return;
            if (response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (error) {
            if (signal?.aborted) return;
            if (error.code === 'ERR_NETWORK' && retries > 0) {
                await new Promise(resolve => setTimeout(resolve, 500 * (3 - retries)));
                return getUserCart(token, signal, retries - 1);
            }
            console.error(error);
            toast.error('Failed to fetch cart');
        }
    }

    useEffect(() => {
        const controller = new AbortController();
        queueMicrotask(() => {
            if (!controller.signal.aborted) getProductsData(controller.signal);
        });
        return () => controller.abort();
    }, [])

    useEffect(() => {
        if (!token) return;

        const controller = new AbortController();
        queueMicrotask(() => {
            if (!controller.signal.aborted) getUserCart(token, controller.signal);
        });
        return () => controller.abort();
    }, [token])


    const value = {
        currency, delivery_fee,
        products, search, setSearch, showSearch, setShowSearch,
        wishlist, toggleWishlist,
        cartItems, setCartItems, addCart, orders, placeOrder,
        getCartCount, updateQuantity,
        getCartAmount, Navigate, backendUrl,
        setToken, token, logout
    }

    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders])

    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }, [wishlist])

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