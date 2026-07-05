import React from 'react';
import './LabResults.css';

const LabResults = ({ labResults }) => {
  return (
    <aside className="lab-results">
      <h2 className="section-title">Lab Results</h2>
      <div className="results-list">
        {labResults?.map((result, index) => (
          <div key={index} className="result-item">
            <span className="result-name">{result}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 3H5C3.89543 3 3 3.89543 3 5V15C3 16.1046 3.89543 17 5 17H15C16.1046 17 17 16.1046 17 15V5C17 3.89543 16.1046 3 15 3Z" fill="#072635"/>
              <path d="M8.5 13.5L14.5 7.5M14.5 7.5H9.5M14.5 7.5V12.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default LabResults;
