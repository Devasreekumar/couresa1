import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SignupForm } from './components/SignupForm';
import { LoginForm } from './components/LoginForm';
import { Profile } from './components/Profile';
import { Home } from './pages/Home';
import { FindDoctorSearch } from './pages/FindDoctorSearch';
import { InstantConsultation } from './pages/InstantConsultation';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

interface User {
  name: string;
  email: string;
  phone: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check for saved user in localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('medicare_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const handleSignup = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('medicare_user', JSON.stringify(userData));
    toast.success(`Welcome to MediCare, ${userData.name}!`);
  };

  const handleLogin = (email: string) => {
    // In a real app, this would validate credentials
    // For demo purposes, we'll use mock data or create a new user
    const savedUser = localStorage.getItem('medicare_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      if (userData.email === email) {
        setUser(userData);
        setIsLoggedIn(true);
        toast.success(`Welcome back, ${userData.name}!`);
        return;
      }
    }
    
    // Create a mock user for demo
    const mockUser: User = {
      name: 'John Doe',
      email: email,
      phone: '+1 (555) 123-4567',
    };
    setUser(mockUser);
    setIsLoggedIn(true);
    localStorage.setItem('medicare_user', JSON.stringify(mockUser));
    toast.success(`Welcome back, ${mockUser.name}!`);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('medicare_user');
    toast.success('Logged out successfully');
  };

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/preview_page.html" element={<Home />} />
          <Route path="/find-doctor" element={<FindDoctorSearch />} />
          <Route path="/instant-consultation" element={<InstantConsultation />} />
          <Route
            path="/signup"
            element={
              isLoggedIn ? <Navigate to="/" /> : <SignupForm onSignup={handleSignup} />
            }
          />
          <Route
            path="/login"
            element={
              isLoggedIn ? <Navigate to="/" /> : <LoginForm onLogin={handleLogin} />
            }
          />
          <Route
            path="/profile"
            element={
              isLoggedIn && user ? (
                <Profile user={user} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          {/* Catch-all route for unmatched paths */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Toaster position="top-right" />
      </div>
    </Router>
  );
}
