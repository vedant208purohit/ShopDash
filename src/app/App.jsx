import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
// ThemeProvider removed — dark mode logic removed by request
import AuthProvider from '../context/AuthContext';
import CartProvider from '../context/CartContext';
import AppRoutes from './routes';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2500,
              style: {
                borderRadius: '0.75rem',
                padding: '12px 16px',
                fontSize: '14px',
              },
            }}
          />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
