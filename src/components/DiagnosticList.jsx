import React from 'react';
import './DiagnosticList.css';

const DiagnosticList = ({ diagnosticList }) => {
  return (
    <section className="diagnostic-list">
      <h2 className="section-title">Diagnostic List</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnosticList?.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DiagnosticList;
