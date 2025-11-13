import { createSlice } from '@reduxjs/toolkit';

// Initial cart state
const initialState = {
  items: [],
  totalQty: 0,
  totalAmount: 0,
};

// Redux slice for cart logic
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const plant = action.payload;
      const exists = state.items.find(item => item.id === plant.id);
      if (!exists) {
        state.items.push({ ...plant, quantity: 1, subtotal: plant.price });
        state.totalQty += 1;
        state.totalAmount += plant.price;
      }
    },
    incrementQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity += 1;
        item.subtotal += item.price;
        state.totalQty += 1;
        state.totalAmount += item.price;
      }
    },
    decrementQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        item.subtotal -= item.price;
        state.totalQty -= 1;
        state.totalAmount -= item.price;
      }
    },
    deleteFromCart: (state, action) => {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        state.totalQty -= item.quantity;
        state.totalAmount -= item.subtotal;
        state.items = state.items.filter(item => item.id !== id);
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQty = 0;
      state.totalAmount = 0;
    },
  },
});

export const { addToCart, incrementQty, decrementQty, deleteFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
