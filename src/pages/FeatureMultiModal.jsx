import React from 'react';
import { Heart, Package, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import './FeaturePages.css';

const FeatureMultiModal = () => {
  return (
    <div className="feature-page container fade-in">
      <div className="feature-hero">
        <Heart size={64} className="feature-hero-icon" />
        <h1 className="title-gradient">Multi-Modal Giving</h1>
        <p className="feature-description">
          Donation is not just about money. It's about providing what is needed, when it is needed. Our platform supports multiple ways to give back to the community.
        </p>
      </div>

      <div className="feature-grid-details">
        <div className="detail-card glass-panel">
          <Heart size={32} className="card-icon" />
          <h3>Monetary Donations</h3>
          <p>Directly fund verified campaigns. 100% of your contribution reaches the beneficiary through secure, government-vetted channels.</p>
          <ul className="detail-list">
            <li>Tax benefits under Section 80G</li>
            <li>Real-time receipt generation</li>
            <li>Secure UPI and Card payments</li>
          </ul>
        </div>

        <div className="detail-card glass-panel">
          <Package size={32} className="card-icon" />
          <h3>Goods & Resources</h3>
          <p>Donate physical items like books, laptops, blankets, or surplus food. We match your donations with local NGOs that have verified needs.</p>
          <ul className="detail-list">
            <li>Doorstep pickup for verified items</li>
            <li>Quality assurance checks</li>
            <li>Direct tracking of delivery</li>
          </ul>
        </div>

        <div className="detail-card glass-panel">
          <Clock size={32} className="card-icon" />
          <h3>Volunteer Your Time</h3>
          <p>Professionals and skilled workers can pledge their hours to support public services and teaching programs.</p>
          <ul className="detail-list">
            <li>Skill-based matching</li>
            <li>Certificates of appreciation</li>
            <li>Flexible scheduling</li>
          </ul>
        </div>
      </div>

      <div className="feature-cta">
        <button className="btn-primary">Explore All Campaigns <ArrowRight size={18} /></button>
      </div>
    </div>
  );
};

export default FeatureMultiModal;
