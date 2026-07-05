import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import './BloodPressureChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const BloodPressureChart = ({ data }) => {
  const lastSixMonths = data?.slice(-6) || [];
  
  const chartData = {
    labels: lastSixMonths.map(item => {
      const date = new Date(item.month || item.year + '-' + item.month);
      return date.toLocaleString('default', { month: 'short', year: 'numeric' });
    }),
    datasets: [
      {
        label: 'Systolic',
        data: lastSixMonths.map(item => item.blood_pressure?.systolic?.value || 0),
        borderColor: '#E66FD2',
        backgroundColor: 'rgba(230, 111, 210, 0.1)',
        borderWidth: 3,
        pointRadius: 6,
        pointBackgroundColor: '#E66FD2',
        tension: 0.4,
        fill: false
      },
      {
        label: 'Diastolic',
        data: lastSixMonths.map(item => item.blood_pressure?.diastolic?.value || 0),
        borderColor: '#8C6FE6',
        backgroundColor: 'rgba(140, 111, 230, 0.1)',
        borderWidth: 3,
        pointRadius: 6,
        pointBackgroundColor: '#8C6FE6',
        tension: 0.4,
        fill: false
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14
        },
        bodyFont: {
          size: 13
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          font: {
            size: 12
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 12
          }
        }
      }
    }
  };

  const latestData = lastSixMonths[lastSixMonths.length - 1];

  return (
    <div className="blood-pressure-chart">
      <div className="chart-header">
        <h3>Blood Pressure</h3>
        <div className="chart-period">
          Last 6 months
          <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.415 1.415L6 6L10.585 1.415" stroke="#072635" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div className="chart-content">
        <div className="chart-container">
          <Line data={chartData} options={options} />
        </div>
        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-dot systolic"></div>
            <span>Systolic</span>
          </div>
          <div className="bp-value">
            <span className="value">{latestData?.blood_pressure?.systolic?.value || '--'}</span>
            <div className="bp-status">
              <svg width="10" height="5" viewBox="0 0 10 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 4L5 1L9 4" stroke="#072635" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {latestData?.blood_pressure?.systolic?.levels || 'Normal'}
            </div>
          </div>
          <div className="legend-item">
            <div className="legend-dot diastolic"></div>
            <span>Diastolic</span>
          </div>
          <div className="bp-value">
            <span className="value">{latestData?.blood_pressure?.diastolic?.value || '--'}</span>
            <div className="bp-status">
              <svg width="10" height="5" viewBox="0 0 10 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 4L5 1L9 4" stroke="#072635" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {latestData?.blood_pressure?.diastolic?.levels || 'Normal'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;
