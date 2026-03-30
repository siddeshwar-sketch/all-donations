import React from 'react';
import { CheckCircle, Clock, FileText, AlertCircle } from 'lucide-react';
import './TrackingTimeline.css';

const steps = [
  { id: 1, title: 'Application Submitted', date: 'Oct 24, 2026', status: 'completed', icon: FileText },
  { id: 2, title: 'Document Verification', subtitle: 'Govt. NGO Portal Validation', date: 'Oct 25, 2026', status: 'completed', icon: CheckCircle },
  { id: 3, title: 'Under Review', subtitle: 'Regional Officer Assessment', status: 'current', icon: Clock },
  { id: 4, title: 'Approval Granted', subtitle: 'Campaign Ready to Launch', status: 'pending', icon: AlertCircle },
];

const TrackingTimeline = () => {
  return (
    <div className="tracking-timeline-container glass-panel">
      <div className="tracking-header">
        <h3 className="title-gradient">Document Verification Tracking</h3>
        <span className="tracking-id">Application ID: #GV-84729</span>
      </div>

      <div className="timeline">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.id} className={`timeline-item ${step.status}`}>
              <div className="timeline-marker">
                <div className="icon-wrapper">
                  <Icon size={18} />
                </div>
                {index !== steps.length - 1 && <div className="timeline-line"></div>}
              </div>
              
              <div className="timeline-content">
                <h4 className="step-title">{step.title}</h4>
                {step.subtitle && <p className="step-subtitle">{step.subtitle}</p>}
                {step.date && <span className="step-date">{step.date}</span>}
                
                {step.status === 'current' && (
                  <div className="action-box">
                    <p>Review is taking longer than expected due to high volume.</p>
                    <button className="btn-secondary btn-small">Contact Support</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackingTimeline;
