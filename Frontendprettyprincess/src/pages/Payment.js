import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Payment = ({ cart, placeOrder }) => {
  const navigate = useNavigate();

  return (
    <div className="content">
      <h1>Payment</h1>
      <p>This is a demo shop. No payment is taken and nothing is shipped.</p>
      {cart.length > 0 ? (
        <button onClick={() => { placeOrder(); navigate('/order-history'); }}>Place order</button>
      ) : (
        <Link to="/catalog">Go to the catalog</Link>
      )}
    </div>
  );
}

export default Payment;
