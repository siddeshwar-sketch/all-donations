import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Package, Clock, ShieldCheck } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">
          Empowering Communities with <br />
          <span className="title-gradient">Verified Compassion</span>
        </h1>
        <p className="hero-subtitle">
          The all-in-one government-backed portal for donating money, goods, and time. Ensure 100% transparency and see exactly where your help goes.
        </p>
        
        <div className="hero-actions">
          <Link to="/donate" className="btn-primary hero-btn">Explore Campaigns</Link>
          <Link to="/seek-help" className="btn-secondary hero-btn">I Need Assistance</Link>
        </div>

        <div className="stats-row">
          <div className="stat-card glass-panel">
            <h3>₹4.2 Cr+</h3>
            <p>Funds Verified & Distributed</p>
          </div>
          <div className="stat-card glass-panel">
            <h3>8,400+</h3>
            <p>Goods Successfully Delivered</p>
          </div>
          <div className="stat-card glass-panel">
            <h3>1,200+</h3>
            <p>Govt-Verified NGOs</p>
          </div>
        </div>
      </div>

      <div className="features-section container">
        <h2 className="section-title">How It Works</h2>
        <div className="features-grid">
          <Link to="/feature-multimodal" className="feature-card glass-panel">
            <Heart className="feature-icon" />
            <h3>Multi-Modal Giving</h3>
            <p>Don't just give money. Find local agencies needing old books, laptops, blankets, or volunteer hours.</p>
          </Link>
          
          <Link to="/feature-verified" className="feature-card glass-panel">
            <ShieldCheck className="feature-icon" />
            <h3>100% Verified</h3>
            <p>Every seeker and NGO is authenticated against government databases to eliminate fraud entirely.</p>
          </Link>

          <Link to="/feature-tracking" className="feature-card glass-panel">
            <Package className="feature-icon" />
            <h3>Complete Tracking</h3>
            <p>From the moment you donate to the moment it reaches the beneficiary, track your item's journey.</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
