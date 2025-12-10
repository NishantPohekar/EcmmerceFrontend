import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './assets/context/auth.jsx';
import { CartProvider } from './assets/context/cart.jsx';
import { SearchProvider } from './assets/context/search.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <SearchProvider>

    <App />
        </SearchProvider>

      </CartProvider>
    </AuthProvider>
  </StrictMode>,
)
