import React from 'react';
import './Sidebar.css';

const Sidebar = ({ patients, selectedPatientName }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Patients</h2>
        <div className="search-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="8" cy="8" r="6" stroke="#072635" strokeWidth="2"/>
            <path d="M12.5 12.5L17 17" stroke="#072635" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
      <div className="patient-list">
        {patients.map((patient, index) => (
          <div key={index} className={`patient-item ${patient.name === selectedPatientName ? 'active' : ''}`}>
            <img src={patient.profile_picture} alt={patient.name} className="patient-avatar" />
            <div className="patient-info">
              <h3>{patient.name}</h3>
              <p>{patient.gender}, {patient.age}</p>
            </div>
            <div className="menu-dots">
              <svg width="18" height="4" viewBox="0 0 18 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="2" cy="2" r="2" fill="#072635"/>
                <circle cx="9" cy="2" r="2" fill="#072635"/>
                <circle cx="16" cy="2" r="2" fill="#072635"/>
              </svg>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
