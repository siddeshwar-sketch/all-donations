import React from 'react';
import TrackingTimeline from '../components/TrackingTimeline';
import { UploadCloud, FileCheck, AlertTriangle } from 'lucide-react';
import './SeekerDashboard.css';

const SeekerDashboard = () => {
  return (
    <div className="seeker-dashboard container">
      <div className="dashboard-header">
        <h1 className="title-gradient">Seeker Portal</h1>
        <p>Manage your requests and track government verification status.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          {/* Core Feature: Verification Tracking */}
          <TrackingTimeline />

          <div className="active-requests glass-panel mt">
            <h3>Registered Campaigns</h3>
            <div className="campaign-list">
              <div className="campaign-item pending-review">
                <div className="camp-info">
                  <h4>Kerala Flood Relief Fund</h4>
                  <span>Requested: ₹50,00,000</span>
                </div>
                <div className="camp-status">
                  <AlertTriangle size={16} className="text-warning" />
                  <span>Pending Approval</span>
                </div>
              </div>

              <div className="campaign-item active">
                <div className="camp-info">
                  <h4>Winter Blankets for Homeless</h4>
                  <span>Requested: 500 Blankets</span>
                </div>
                <div className="camp-status">
                  <FileCheck size={16} className="text-success" />
                  <span>Live (320 Raised)</span>
                </div>
              </div>
            </div>
            <button className="btn-primary w-full mt-btn">Create New Request</button>
          </div>
        </div>

        <div className="dashboard-sidebar">
          <div className="document-upload glass-panel">
            <h3>Document Locker</h3>
            <p className="subtext">Upload required NGO certificates or personal IDs for verification.</p>
            
            <div className="upload-dropzone">
              <UploadCloud size={32} className="upload-icon" />
              <p>Drag & drop files here</p>
              <span className="file-types">PDF, JPG, PNG up to 10MB</span>
              <button className="btn-secondary mt-btn">Browse Files</button>
            </div>

            <div className="uploaded-files mt">
              <div className="file-row">
                <FileCheck size={16} className="text-success" />
                <span>NGO_Registered_Doc.pdf</span>
              </div>
              <div className="file-row">
                <FileCheck size={16} className="text-success" />
                <span>President_Adhaar.png</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeekerDashboard;
