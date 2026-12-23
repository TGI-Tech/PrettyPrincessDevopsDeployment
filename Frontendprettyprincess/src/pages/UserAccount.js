import React from 'react';
import { Link } from 'react-router-dom';

const UserAccount = () => {
  return (
    <div className="content">
      <h1>User Account</h1>
      <p>Manage your account details here.</p>
      <p><Link to="/order-history">Order History</Link></p>
      <p><Link to="/login">Login</Link></p>
      <p><Link to="/signup">Sign Up</Link></p>
    </div>
  );
}

export default UserAccount;
