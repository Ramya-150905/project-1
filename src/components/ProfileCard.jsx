import React from 'react';
import './ProfileCard.css';

const ProfileCard = ({ patient }) => {
  return (
    <aside className="profile-card">
      <div className="patient-avatar-large">
        <img src={patient?.profile_picture} alt={patient?.name} />
      </div>
      <h2 className="patient-name">{patient?.name}</h2>
      
      <div className="info-item">
        <div className="info-icon">
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="21" cy="21" r="21" fill="#F6F7F8"/>
            <path d="M21 25.375C25.3495 25.375 28.875 21.8495 28.875 17.5C28.875 13.1505 25.3495 9.625 21 9.625C16.6505 9.625 13.125 13.1505 13.125 17.5C13.125 21.8495 16.6505 25.375 21 25.375Z" fill="#072635"/>
            <path d="M21 28.875C14.9564 28.875 9.27565 31.4678 6.125 35.7695C5.85764 36.1356 5.74921 36.6073 5.83148 37.0676C5.91376 37.5278 6.17871 37.9313 6.57059 38.1875C7.04613 38.4947 7.62035 38.625 8.19313 38.625H33.8069C34.3796 38.625 34.9539 38.4947 35.4294 38.1875C35.8213 37.9313 36.0862 37.5278 36.1685 37.0676C36.2508 36.6073 36.1424 36.1356 35.875 35.7695C32.7244 31.4678 27.0436 28.875 21 28.875Z" fill="#072635"/>
          </svg>
        </div>
        <div className="info-content">
          <div className="info-label">Date Of Birth</div>
          <div className="info-value">{patient?.date_of_birth}</div>
        </div>
      </div>

      <div className="info-item">
        <div className="info-icon">
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="21" cy="21" r="21" fill="#F6F7F8"/>
            <path d="M21 25.375C25.3495 25.375 28.875 21.8495 28.875 17.5C28.875 13.1505 25.3495 9.625 21 9.625C16.6505 9.625 13.125 13.1505 13.125 17.5C13.125 21.8495 16.6505 25.375 21 25.375Z" fill="#072635"/>
            <path d="M10.5 19.25C8.75 21.875 7.875 25.025 7.875 28C7.875 31.5 10.85 34.125 14 34.125H28C31.15 34.125 34.125 31.5 34.125 28C34.125 25.025 33.25 21.875 31.5 19.25" fill="#072635"/>
          </svg>
        </div>
        <div className="info-content">
          <div className="info-label">Gender</div>
          <div className="info-value">{patient?.gender}</div>
        </div>
      </div>

      <div className="info-item">
        <div className="info-icon">
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="21" cy="21" r="21" fill="#F6F7F8"/>
            <path d="M29.75 7H12.25C11.0074 7 10 8.00736 10 9.25V32.75C10 33.9926 11.0074 35 12.25 35H29.75C30.9926 35 32 33.9926 32 32.75V9.25C32 8.00736 30.9926 7 29.75 7Z" fill="#072635"/>
            <path d="M21 30.625C22.4497 30.625 23.625 29.4497 23.625 28C23.625 26.5503 22.4497 25.375 21 25.375C19.5503 25.375 18.375 26.5503 18.375 28C18.375 29.4497 19.5503 30.625 21 30.625Z" fill="#F6F7F8"/>
            <path d="M12.25 10.5H29.75V21.875H12.25V10.5Z" fill="#F6F7F8"/>
          </svg>
        </div>
        <div className="info-content">
          <div className="info-label">Contact Info</div>
          <div className="info-value">{patient?.phone_number}</div>
        </div>
      </div>

      <div className="info-item">
        <div className="info-icon">
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="21" cy="21" r="21" fill="#F6F7F8"/>
            <path d="M32 10.5H10C8.89543 10.5 8 11.3954 8 12.5V29.5C8 30.6046 8.89543 31.5 10 31.5H32C33.1046 31.5 34 30.6046 34 29.5V12.5C34 11.3954 33.1046 10.5 32 10.5Z" fill="#072635"/>
            <path d="M8 14L21 22.75L34 14" fill="#F6F7F8"/>
          </svg>
        </div>
        <div className="info-content">
          <div className="info-label">Emergency Contacts</div>
          <div className="info-value">{patient?.emergency_contact}</div>
        </div>
      </div>

      <div className="info-item">
        <div className="info-icon">
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="21" cy="21" r="21" fill="#F6F7F8"/>
            <path d="M28.875 10.5H13.125C11.9124 10.5 10.9375 11.4749 10.9375 12.6875V29.3125C10.9375 30.5251 11.9124 31.5 13.125 31.5H28.875C30.0876 31.5 31.0625 30.5251 31.0625 29.3125V12.6875C31.0625 11.4749 30.0876 10.5 28.875 10.5Z" fill="#072635"/>
            <path d="M21 16.625C23.4184 16.625 25.375 14.6684 25.375 12.25C25.375 9.83164 23.4184 7.875 21 7.875C18.5816 7.875 16.625 9.83164 16.625 12.25C16.625 14.6684 18.5816 16.625 21 16.625Z" fill="#F6F7F8"/>
            <path d="M21 19.25C17.6929 19.25 14.875 22.0679 14.875 25.375V28.875H27.125V25.375C27.125 22.0679 24.3071 19.25 21 19.25Z" fill="#F6F7F8"/>
          </svg>
        </div>
        <div className="info-content">
          <div className="info-label">Insurance Provider</div>
          <div className="info-value">{patient?.insurance_type}</div>
        </div>
      </div>

      <button className="show-info-btn">Show All Information</button>
    </aside>
  );
};

export default ProfileCard;
