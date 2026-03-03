import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import PopularCourses from './components/PopularCourses'
import PopularCategories from './components/PopularCategories'
import BestInstructors from './components/BestInstructors'
import StudentFeedback from './pages/StudentFeedback'
import EDexLanding from './pages/EDexLanding'
import StatsSection from './pages/StatsSection'
import Footer from './pages/Footer'
import Feedbacksection from './pages/Feedbacksection'

function App() {
  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const [view, setView] = useState("home");
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCourses();
    const savedUser = localStorage.getItem("edex_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user from localStorage", e);
        localStorage.removeItem("edex_user");
      }
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCartItems([]);
    }
  }, [user]);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/courses');
      setCourses(response.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  const fetchCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const response = await axios.get('http://localhost:5000/api/cart', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCartItems(response.data);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("edex_user", JSON.stringify(userData));
    if (userData.role === "admin") setView("admin");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("edex_user");
    localStorage.removeItem("token");
    setCartItems([]);
    setView("home");
  };

  return (
    <>
      <EDexLanding
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        view={view}
        setView={setView}
        courses={courses}
        refreshCourses={fetchCourses}
        cartItems={cartItems}
        refreshCart={fetchCart}
      />
      {view === "home" && (
        <>
          <StatsSection />
          <PopularCourses
            courses={courses}
            user={user}
            refreshCourses={fetchCourses}
            refreshCart={fetchCart}
          />
          <PopularCategories />
          <BestInstructors />
          <StudentFeedback />
          <Feedbacksection />
          <Footer />
        </>
      )}
    </>
  )
}

export default App
