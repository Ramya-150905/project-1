import React from 'react';
import BloodPressureChart from './BloodPressureChart';
import HealthCards from './HealthCards';
import './DiagnosisHistory.css';

const DiagnosisHistory = ({ diagnosisHistory, vitals }) => {
  return (
    <section className="diagnosis-history">
      <h2 className="section-title">Diagnosis History</h2>
      <BloodPressureChart data={diagnosisHistory} />
      <HealthCards vitals={vitals} />
    </section>
  );
};

export default DiagnosisHistory;
