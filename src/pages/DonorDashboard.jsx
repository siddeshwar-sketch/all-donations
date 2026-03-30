import React, { useState } from 'react';
import CampaignCard from '../components/CampaignCard';
import './DonorDashboard.css';

const mockCampaigns = [
  {
    id: 1,
    title: 'Emergency Flood Relief - Kerala',
    imgUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80',
    category: 'Disaster',
    goal: 5000000,
    raised: 3250000,
    type: 'urgent',
    daysLeft: 5
  },
  {
    id: 2,
    title: 'Laptops for Rural Students',
    imgUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80',
    category: 'Education',
    goal: 500000,
    raised: 120000,
    type: 'ongoing',
    daysLeft: 45
  },
  {
    id: 3,
    title: 'Winter Medical Camp Supplies',
    imgUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80',
    category: 'Medical',
    goal: 800000,
    raised: 650000,
    type: 'ongoing',
    daysLeft: 12
  }
];

const DonorDashboard = () => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="donor-dashboard container">
      <div className="dashboard-header">
        <h1 className="title-gradient">Donor Portal</h1>
        <p>Your verified gateway to make an impact. Browse 100% government-authenticated campaigns.</p>
      </div>

      <div className="filter-bar">
        <button className={`filter-btn ${filter === 'All' ? 'active' : ''}`} onClick={() => setFilter('All')}>All</button>
        <button className={`filter-btn ${filter === 'Urgent' ? 'active' : ''}`} onClick={() => setFilter('Urgent')}>Urgent Needs</button>
        <button className={`filter-btn ${filter === 'Education' ? 'active' : ''}`} onClick={() => setFilter('Education')}>Education</button>
        <button className={`filter-btn ${filter === 'Medical' ? 'active' : ''}`} onClick={() => setFilter('Medical')}>Medical</button>
      </div>

      <div className="campaigns-grid">
        {mockCampaigns.map(campaign => (
          <CampaignCard key={campaign.id} {...campaign} />
        ))}
      </div>
    </div>
  );
};

export default DonorDashboard;
