import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';

// Import actual components
import Register from './pages/auth/Register';
import Login from './pages/auth/Login';
import BlogsList from './pages/blogs/BlogsList';
import BlogDetail from './pages/blogs/BlogDetail';
import CreateBlog from './pages/blogs/CreateBlog';
import EditBlog from './pages/blogs/EditBlog';
import Profile from './pages/profile/Profile';

// Use BlogsList as Home component
const Home = BlogsList;

// Layout component with Navbar
const Layout = ({ children }) => (
  <div className="min-h-screen bg-gray-100">
    <Navbar />
    <main className="container mx-auto p-4">
      {children}
    </main>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/blogs" element={<BlogsList />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          
          {/* Routes that should be accessible without login for demonstration */}
          <Route path="/create" element={<CreateBlog />} />
          <Route path="/edit/:id" element={<EditBlog />} />
          
          {/* Protected Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </Layout>
    </AuthProvider>
  );
}

export default App;