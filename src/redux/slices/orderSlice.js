import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_ORDERS } from '../../services/data';


const getInitialOrders = () => {
  const saved = localStorage.getItem('ecom_orders');
  return saved ? JSON.parse(saved) : INITIAL_ORDERS;
};

const orderSlice = createSlice({
  name: 'order',
  initialState: {
    orders: getInitialOrders(),
  },
  reducers: {
    updateOrderStatusRedux: (state, action) => {
      const { id, newStatus } = action.payload;
      const order = state.orders.find((o) => o.id === id);
      if (order) {
        order.status = newStatus;
        localStorage.setItem('ecom_orders', JSON.stringify(state.orders));
      }
    },
    addOrderRedux: (state, action) => {
      state.orders.unshift(action.payload);
      localStorage.setItem('ecom_orders', JSON.stringify(state.orders));
    },
  },
});

export const { updateOrderStatusRedux, addOrderRedux } = orderSlice.actions;
export default orderSlice.reducer;
