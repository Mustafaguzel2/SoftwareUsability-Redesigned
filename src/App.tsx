import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/kayit" element={<RegisterPage />} />
            <Route path="/giris" element={<LoginPage />} />
            <Route path="/profil" element={<ProfilePage />} />
            <Route path="/arama" element={<SearchResultsPage />} />
            <Route path="/kategori/:slug" element={<SearchResultsPage />} />
            <Route path="/urun/:slug" element={<ProductDetailPage />} />
            <Route path="/sepet" element={<CartPage />} />
            <Route path="/odeme" element={<CheckoutPage />} />
            <Route path="/siparis-onay" element={<OrderConfirmationPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
