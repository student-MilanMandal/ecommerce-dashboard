import { createSlice } from '@reduxjs/toolkit';

const INITIAL_ORDERS = [
  { id: 'ORD-9021', customer: 'Rahul Sharma', email: 'rahul@gmail.com', itemsCount: 2, total: 17498, status: 'Delivered', paymentStatus: 'Paid', date: '2026-07-24' },
  { id: 'ORD-9022', customer: 'Priya Patel', email: 'priya@gmail.com', itemsCount: 1, total: 8999, status: 'Processing', paymentStatus: 'Paid', date: '2026-07-24' },
  { id: 'ORD-9023', customer: 'Amit Kumar', email: 'amit@gmail.com', itemsCount: 3, total: 18497, status: 'Shipped', paymentStatus: 'Paid', date: '2026-07-23' },
  { id: 'ORD-9024', customer: 'Sneha Roy', email: 'sneha@gmail.com', itemsCount: 1, total: 2499, status: 'Pending', paymentStatus: 'Unpaid', date: '2026-07-23' },
  { id: 'ORD-9025', customer: 'Vikram Singh', email: 'vikram@gmail.com', itemsCount: 4, total: 27996, status: 'Cancelled', paymentStatus: 'Refunded', date: '2026-07-22' },
  { id: 'ORD-9026', customer: 'Anish Roy', email: 'anish@gmail.com', itemsCount: 2, total: 12500, status: 'Delivered', paymentStatus: 'Paid', date: '2026-06-18' },
  { id: 'ORD-9027', customer: 'Deepak Das', email: 'deepak@gmail.com', itemsCount: 1, total: 4500, status: 'Delivered', paymentStatus: 'Paid', date: '2026-05-12' },
];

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
