import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DiagnosisHistory from './components/DiagnosisHistory';
import DiagnosticList from './components/DiagnosticList';
import ProfileCard from './components/ProfileCard';
import LabResults from './components/LabResults';
import { fetchPatients, getJessicaTaylor } from './services/api';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchPatients();
        setPatients(data);
        const jessica = getJessicaTaylor(data);
        setSelectedPatient(jessica);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Loading patient data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <div className="main-content">
        <Sidebar patients={patients} selectedPatientName={selectedPatient?.name} />
        <div className="dashboard">
          <DiagnosisHistory 
            diagnosisHistory={selectedPatient?.diagnosis_history} 
            vitals={selectedPatient?.diagnosis_history?.[selectedPatient?.diagnosis_history?.length - 1]}
          />
          <DiagnosticList diagnosticList={selectedPatient?.diagnostic_list} />
        </div>
        <div className="patient-details">
          <ProfileCard patient={selectedPatient} />
          <LabResults labResults={selectedPatient?.lab_results} />
        </div>
      </div>
    </div>
  );
}

export default App;
