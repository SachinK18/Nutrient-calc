import React, { useState, useMemo } from 'react';
import './Charts.css';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const lastFiveDaysData = [
  { calories: 1850, protein: 90, carbs: 220, fat: 65 },
  { calories: 2100, protein: 110, carbs: 250, fat: 70 },
  { calories: 1950, protein: 95, carbs: 230, fat: 68 },
  { calories: 2200, protein: 115, carbs: 260, fat: 72 },
  { calories: 2050, protein: 105, carbs: 240, fat: 67 },
];

const lastFiveDaysBmi = [24.5, 24.6, 24.4, 24.5, 24.3];
const lastFiveDaysProgress = [60, 65, 75, 70, 80, 85];
const lastFiveDaysWeight = [70.5, 70.2, 70.3, 70.0, 69.8];

// --- THE FIX IS ON THIS LINE ---
// We add a default value to nutrientTotals.
function Charts({ nutrientTotals = { calories: 0, protein: 0, carbs: 0, fat: 0 } }) {
  const [selectedNutrient, setSelectedNutrient] = useState('calories');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  const dateLabels = [];
  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dateLabels.push(date.toLocaleString(undefined, { month: 'short', day: 'numeric' }));
  }

  const historicalData = lastFiveDaysData.map(day => {
    // Correctly handle 'carbs' which has a different key name in some places
    const key = selectedNutrient === 'carbs' ? 'carbs' : selectedNutrient;
    return day[key];
  });
  
  // This line is now safe because nutrientTotals is never undefined
  const todayData = nutrientTotals[selectedNutrient];
  const fullChartData = [...historicalData, todayData];
  
  const nutrientChartData = {
    labels: dateLabels,
    datasets: [{
      label: `${selectedNutrient.charAt(0).toUpperCase() + selectedNutrient.slice(1)}`,
      data: fullChartData,
      backgroundColor: 'rgba(39, 174, 96, 0.6)',
      borderColor: 'rgba(39, 174, 96, 1)',
      borderWidth: 1,
    }],
  };
  
  // ... (the rest of the file remains exactly the same)
  const nutrientChartOptions = {
    responsive: true,
    plugins: { legend: { position: 'top' }, title: { display: true, text: `Nutrient Intake Over Last 6 Days` } },
    scales: { y: { beginAtZero: true } }
  };

  const calculatedBmi = useMemo(() => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    return (h > 0 && w > 0) ? (w / (h * h)).toFixed(2) : 0;
  }, [weight, height]);
  
  const fullBmiData = [...lastFiveDaysBmi, calculatedBmi];

  const bmiChartData = {
    labels: dateLabels,
    datasets: [{
      label: 'BMI',
      data: fullBmiData,
      backgroundColor: 'rgba(52, 152, 219, 0.6)',
      borderColor: 'rgba(52, 152, 219, 1)',
      borderWidth: 1,
    }]
  };
  
  const bmiChartOptions = {
    responsive: true,
    plugins: { legend: { position: 'top' }, title: { display: true, text: `BMI Over Last 6 Days` } },
    scales: { y: { beginAtZero: false, min: 15, max: 35 } }
  };

  const progressChartData = {
    labels: dateLabels,
    datasets: [{
      label: 'Progress Score', data: lastFiveDaysProgress, fill: true,
      borderColor: 'rgb(255, 99, 132)', backgroundColor: 'rgba(255, 99, 132, 0.2)', tension: 0.1
    }]
  };
  const progressChartOptions = {
    responsive: true,
    plugins: { legend: { position: 'top' }, title: { display: true, text: 'Weekly Progress' } },
    scales: { y: { beginAtZero: true, max: 100 } }
  };

  const fullWeightData = [...lastFiveDaysWeight, weight || 0];
  const weightChartData = {
    labels: dateLabels,
    datasets: [{
      label: 'Weight (kg)', data: fullWeightData,
      backgroundColor: 'rgba(75, 192, 192, 0.6)', borderColor: 'rgba(75, 192, 192, 1)', borderWidth: 1,
    }]
  };
  const weightChartOptions = {
    responsive: true,
    plugins: { legend: { position: 'top' }, title: { display: true, text: 'Weight Over Last 6 Days' } },
    scales: { y: { beginAtZero: false, min: 60 } }
  };

  return (
    <section className="charts-section">
      <h2 className="section-title">Visualization</h2>
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3>1. Nutrients Chart</h3>
            <select className="nutrient-select" value={selectedNutrient} onChange={(e) => setSelectedNutrient(e.target.value)} >
              <option value="calories">Calories</option> <option value="protein">Protein</option>
              <option value="carbs">Carbohydrates</option> <option value="fat">Fat</option>
            </select>
          </div>
          <div className="chart-wrapper">
            <Bar options={nutrientChartOptions} data={nutrientChartData} />
          </div>
        </div>
        <div className="chart-card">
          <h3>2. BMI</h3>
          <div className="bmi-calculator">
            <div className="input-group-horizontal">
              <div className="input-item">
                <label htmlFor="weight">Weight (kg)</label>
                <input type="number" id="weight" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g., 70" />
              </div>
              <div className="input-item">
                <label htmlFor="height">Height (cm)</label>
                <input type="number" id="height" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g., 175" />
              </div>
            </div>
            {/* ... rest of JSX is unchanged ... */}
            <div className="chart-wrapper">
                <Bar options={bmiChartOptions} data={bmiChartData} />
            </div>
          </div>
        </div>
        
        <div className="chart-card">
          <h3>3. Progress</h3>
          <div className="chart-wrapper">
            <Line options={progressChartOptions} data={progressChartData} />
          </div>
        </div>
        <div className="chart-card">
          <h3>4. Weight</h3>
          <div className="chart-wrapper">
            <Bar options={weightChartOptions} data={weightChartData} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Charts;