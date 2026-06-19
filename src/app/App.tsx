import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { ProfilePage } from './pages/ProfilePage';
import { OrdersPage } from './pages/OrdersPage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import {Toaster} from './components/ui/sonner';
import { AdminProtectedRoute } from './pages/admin/AdminProtectedRoute';
import { AdminLogin } from './pages/admin/AdminLogin';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isLoginRoute = location.pathname === '/login';

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminRoute && !isLoginRoute && <Navbar />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrdersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/search" element={<CollectionsPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          {/* <Route path="/admin/*" element={ <AdminProtectedRoute>
      <AdminDashboard />
    </AdminProtectedRoute>} /> */}
    <Route path="/admin/*" element={ 
      <AdminDashboard />
    } />
        </Routes>
      </div>
      {!isAdminRoute && !isLoginRoute && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
         <Toaster />
        <AppContent />
      </AppProvider>
    </BrowserRouter>
  );
}