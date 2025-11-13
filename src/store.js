import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cartSlice';

// Configure global Redux store
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
