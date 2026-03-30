import React from 'react';
import { Package, ShieldCheck, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import './FeaturePages.css';

const FeatureTracking = () => {
  return (
    <div className="feature-page container fade-in">
      <div className="feature-hero">
        <Package size={64} className="feature-hero-icon" />
        <h1 className="title-gradient">End-to-End Tracking</h1>
        <p className="feature-description">
          Every resource, every rupee, and every volunteer hour is tracked from the moment it is pledged until it reaches the beneficiary.
        </p>
      </div>

      <div className="feature-grid-details">
        <div className="detail-card glass-panel">
          <ShieldCheck size={32} className="card-icon" />
          <h3>Secure Blockchain Ledger</h3>
          <p>We use a decentralized, immutable ledger to record all transactions, ensuring that no data can be altered or deleted.</p>
        </div>

        <div className="detail-card glass-panel">
          <MapPin size={32} className="card-icon" />
          <h3>Real-time GPS Tracking</h3>
          <p>For physical goods, track the delivery van in real-time as it moves from the collection center to the recipient.</p>
        </div>

        <div className="detail-card glass-panel">
          <Package size={32} className="card-icon" />
          <h3>Proof of Delivery</h3>
          <p>Beneficiaries acknowledge receipt using a secure OTP-based confirmation, which is instantly updated on your dashboard.</p>
        </div>
      </div>

      <div className="tracking-summary glass-panel">
        <h3>Resource Life Cycle</h3>
        <div className="timeline-horizontal">
          <div className="timeline-step">
            <CheckCircle className="timeline-dot" />
            <span>Pledge</span>
          </div>
          <div className="timeline-divider"></div>
          <div className="timeline-step">
            <CheckCircle className="timeline-dot" />
            <span>Verfication</span>
          </div>
          <div className="timeline-divider"></div>
          <div className="timeline-step">
            <CheckCircle className="timeline-dot" />
            <span>Dispatch</span>
          </div>
          <div className="timeline-divider"></div>
          <div className="timeline-step">
            <CheckCircle className="timeline-dot" />
            <span>Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureTracking;
