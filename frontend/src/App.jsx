import './App.css';
import Header from '../components/Header';
import Home from '../components/pages/Home';
import AdminLayout from '../components/Admin/AdminLayout';
import AddProduct from '../components/Admin/AddProduct';
import AllPRoducts from '../components/Admin/AllPRoducts';
import { Routes, Route, useLocation } from 'react-router-dom';
import Oredrs from '../components/Admin/Oredrs';
import { Settings } from 'lucide-react';
import AddCategory from '../components/Admin/AddCategory';
import SignIn from '../components/pages/signIn';
import Signup from '../components/pages/Signup'
import Users from '../components/Admin/Users';
import { Navigate } from 'react-router-dom';

function App() {
  const location = useLocation();
const hideHeader = /^\/(admin|signin|register)(\/|$)/.test(location.pathname);
  return (
    <>
      {!hideHeader && <Header />}
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/products" element={<AllPRoducts />} />
        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="add-product" element={<AddProduct />} />
          <Route path="All-products" element={<AllPRoducts />} />
          <Route path="add-category" element={<AddCategory />} />
          <Route path="orders" element={<Oredrs />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
