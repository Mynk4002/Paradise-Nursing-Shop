import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cartSlice';

// Single plant card for product listing
const PlantCard = ({ plant }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const inCart = cartItems.some(item => item.id === plant.id);

  const handleAddToCart = () => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} className="plant-image" />
      <h3>{plant.name}</h3>
      <p>₹{plant.price}</p>
      <button
        onClick={handleAddToCart}
        disabled={inCart}
        className={inCart ? "btn-disabled" : ""}
      >
        {inCart ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
};

export default PlantCard;
