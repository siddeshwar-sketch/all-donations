import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DonorDashboard from './pages/DonorDashboard';
import SeekerDashboard from './pages/SeekerDashboard';
import Login from './pages/Login';
import FeatureMultiModal from './pages/FeatureMultiModal';
import FeatureVerified from './pages/FeatureVerified';
import FeatureTracking from './pages/FeatureTracking';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/donate" element={<DonorDashboard />} />
            <Route path="/seek-help" element={<SeekerDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/feature-multimodal" element={<FeatureMultiModal />} />
            <Route path="/feature-verified" element={<FeatureVerified />} />
            <Route path="/feature-tracking" element={<FeatureTracking />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
