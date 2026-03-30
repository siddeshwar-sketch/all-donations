import React from 'react';
import { Target, Clock, ArrowRight } from 'lucide-react';
import './CampaignCard.css';

const CampaignCard = ({ title, imgUrl, category, goal, raised, type, daysLeft }) => {
  const progress = Math.min((raised / goal) * 100, 100);

  return (
    <div className="campaign-card glass-panel">
      <div className="card-image-wrap">
        <img src={imgUrl} alt={title} className="card-image" />
        <span className="card-category">{category}</span>
        <span className={`card-type ${type === 'urgent' ? 'urgent' : ''}`}>
          {type === 'urgent' ? 'Urgent Need' : 'Ongoing'}
        </span>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        
        <div className="progress-section">
          <div className="progress-info">
            <span className="raised">₹{raised.toLocaleString()} raised</span>
            <span className="goal">of ₹{goal.toLocaleString()}</span>
          </div>
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        
        <div className="card-footer">
          <div className="time-left">
            <Clock size={16} />
            <span>{daysLeft} days left</span>
          </div>
          <button className="donate-btn">
            Donate <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
