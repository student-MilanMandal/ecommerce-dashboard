import { createSlice } from '@reduxjs/toolkit';

const getInitialUser = () => {
  const saved = localStorage.getItem('emart_user');
  if (saved) {
    try { return JSON.parse(saved); } catch { return null; }
  }
  return null;
};

const getInitialAuth = () => {
  return Boolean(localStorage.getItem('emart_auth_token'));
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: getInitialUser(),
    isAuthenticated: getInitialAuth(),
    loading: false,
    error: null,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      localStorage.setItem('emart_auth_token', 'active_session_token_99');
      localStorage.setItem('emart_user', JSON.stringify(action.payload));
      localStorage.setItem('ecom_user_profile', JSON.stringify(action.payload));
    },
    logoutUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('emart_auth_token');
      localStorage.removeItem('emart_user');
      localStorage.removeItem('ecom_user_profile');
    },
    updateUserProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem('emart_user', JSON.stringify(state.user));
        localStorage.setItem('ecom_user_profile', JSON.stringify(state.user));
      }
    },
    setAuthLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { loginSuccess, logoutUser, updateUserProfile, setAuthLoading } = authSlice.actions;
export default authSlice.reducer;
