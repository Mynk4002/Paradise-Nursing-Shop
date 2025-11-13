import React from 'react';
import { useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import { useNavigate } from 'react-router-dom';

// Cart page content
const CartPage = () => {
  const { items, totalQty, totalAmount } = useSelector(state => state.cart);
  const navigate = useNavigate();

  const handleCheckout = () => {
    alert('Coming Soon');
  };

  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      {items.length === 0 ? (
        <p>No plants in your cart yet.</p>
      ) : (
        <>
          <div className="cart-summary">
            <span>Total Plants: {totalQty}</span>
            <span>Total Cost: ₹{totalAmount}</span>
          </div>
          <div className="cart-items-list">
            {items.map(item => (
              <CartItem item={item} key={item.id} />
            ))}
          </div>
          <div className="cart-actions">
            <button onClick={() => navigate('/products')}>Continue Shopping</button>
            <button onClick={handleCheckout}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
