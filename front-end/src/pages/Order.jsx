import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';

const Order = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/order/user-orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({}),
      });

      const data = await response.json();

      if (data.success) {
        let allOrdersItem = [];
        data.orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
            });
          });
        });

        setOrderData(allOrdersItem.reverse());
      }
    } catch (error) {
      console.error('Error loading order data:', error);
    }
  };

  React.useEffect(() => {
    if (token) {
      loadOrderData();
    }
  }, [token]);

  return (
    <div className="border-t pt-16">
      <div className="text-2xl">
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>
      <div>
        {orderData.length > 0 ? (
          orderData.map((item, index) => (
            <div
              key={item._id ? `${item._id}-${index}` : index}
              className="py-6 border-t border-b border-butter/20 text-butter flex flex-col md:flex-row md:items-center md:justify-between gap-6"
            >
              {/* Left side: product info */}
              <div className="flex items-start gap-6 text-sm">
                <img
                  className="w-20 h-20 object-cover rounded"
                  src={item.image?.[0] || '/placeholder.png'}
                  alt={item.name || 'Product'}
                />
                <div>
                  <p className="sm:text-base font-medium">{item.name || 'Product'}</p>
                  <div className="flex items-center gap-3 mt-2 text-base text-butter">
                    <p className="text-lg">
                      {currency}
                      {item.price ?? '0.00'}
                    </p>
                    <p>Quantity: {item.quantity || 1}</p>
                    <p>Size: {item.size || 'N/A'}</p>
                  </div>
                  <p className="mt-2">
                    Date:{" "}
                    {new Date(item.date || Date.now()).toLocaleDateString(undefined, {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="mt-1">Payment: {item.paymentMethod || 'COD'}</p>
                </div>
              </div>

              {/* Right side: status + button */}
              <div className="flex items-center gap-4 md:ml-auto">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <p className="text-sm md:text-base">
                    {item.status || 'Order Placed'}
                  </p>
                </div>
                <button onClick={loadOrderData} className="border border-butter/40 text-butter px-4 py-2 text-sm font-medium rounded-sm hover:bg-butter/10">
                  Track Order
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-butter/60 py-8">You have no orders yet.</p>
        )}
      </div>
    </div>
  );
};

export default Order;
