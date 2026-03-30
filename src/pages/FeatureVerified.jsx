import React from 'react';
import { ShieldCheck, CheckCircle, FileText, Lock, ArrowRight } from 'lucide-react';
import './FeaturePages.css';

const FeatureVerified = () => {
  return (
    <div className="feature-page container fade-in">
      <div className="feature-hero">
        <ShieldCheck size={64} className="feature-hero-icon" />
        <h1 className="title-gradient">100% Verified Transparency</h1>
        <p className="feature-description">
          Our platform is built on trust. Every NGO, beneficiary, and campaign is rigorously vetted using government-level verification protocols.
        </p>
      </div>

      <div className="feature-grid-details">
        <div className="detail-card glass-panel">
          <CheckCircle size={32} className="card-icon" />
          <h3>Entity Authentication</h3>
          <p>NGOs must provide valid 12A/80G registrations. We cross-reference these with the national NGO Darpan portal.</p>
        </div>

        <div className="detail-card glass-panel">
          <FileText size={32} className="card-icon" />
          <h3>Aadhaar/Identity Check</h3>
          <p>Individual requesters are verified using Aadhaar-based e-KYC to prevent duplicate and fraudulent claims.</p>
        </div>

        <div className="detail-card glass-panel">
          <Lock size={32} className="card-icon" />
          <h3>Secure Data Storage</h3>
          <p>All sensitive information is encrypted and stored in government-compliant data centers with multi-layer security.</p>
        </div>
      </div>

      <div className="verification-steps glass-panel">
        <h3>Our Verification Workflow</h3>
        <div className="steps-row">
          <div className="step-box">
            <span className="step-num">1</span>
            <h4>Application</h4>
            <p>NGOs apply with registration documents.</p>
          </div>
          <div className="step-arrow"><ArrowRight /></div>
          <div className="step-box">
            <span className="step-num">2</span>
            <h4>Field Visit</h4>
            <p>Verification by local field officers.</p>
          </div>
          <div className="step-arrow"><ArrowRight /></div>
          <div className="step-box">
            <span className="step-num">3</span>
            <h4>Board Review</h4>
            <p>Final approval by humanitarian steering committee.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureVerified;
