import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { ProductProvider } from './context/ProductContext';
import AppLoader from './components/common/AppLoader';
import CustomCursor from './components/common/CustomCursor';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <ProductProvider>
              <AppLoader />
              <CustomCursor />
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </ProductProvider>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </Provider>
  );
}

export default App;
