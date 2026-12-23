import React from 'react';

const OrderHistory = ({ orders }) => {
  return (
    <div className="content">
      <h1>Order History</h1>
      <p>View your past orders.</p>
      {orders.length === 0 && <p>You have no orders yet.</p>}
      <ul>
        {orders.map((order, index) => (
          <li key={index}>{order.date}: {order.products} (${order.total})</li>
        ))}
      </ul>
    </div>
  );
}

export default OrderHistory;
