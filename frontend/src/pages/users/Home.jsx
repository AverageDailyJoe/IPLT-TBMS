import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
// Sesuaikan path import ini ke folder components Anda
import Navbar from '../../components/Navbar'; 
import Hero from '../../components/Hero';
import Features from '../../components/Features';
import Footer from '../../components/Footer';
import { UserContext } from '../../contexts/UserContext';

// Ubah nama fungsi dari 'App' menjadi 'Home'
function Home() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm("Confirm Logout?")) {
      setUser({ username: null, posts: [] });
      sessionStorage.removeItem("username");
      sessionStorage.removeItem("token");
      navigate("/");
    }
  };

  return (
    // React Fragment (<>) digunakan untuk membungkus semua elemen
    <> 
      <Navbar user={user} onLogout={handleLogout} />
      <Hero />
      <Features />
      <Footer />
    </>
  )
}

export default Home;