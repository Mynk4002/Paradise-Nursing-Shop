import React from 'react';
import { useDispatch } from 'react-redux';
import { incrementQty, decrementQty, deleteFromCart } from '../features/cartSlice';

// Single cart item in shopping cart
const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p>Unit Price: ₹{item.price}</p>
        <div className="quantity-controls">
          <button onClick={() => dispatch(decrementQty(item.id))} disabled={item.quantity <= 1}>–</button>
          <span>{item.quantity}</span>
          <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
        </div>
        <p>Subtotal: ₹{item.subtotal}</p>
        <button onClick={() => dispatch(deleteFromCart(item.id))} className="delete-btn">Delete</button>
      </div>
    </div>
  );
};

export default CartItem;
