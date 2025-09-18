import React from 'react';

import MealAnalyzer from './MealAnalyzer';

import './Charts.css';



// --- THE FIX IS ON THIS LINE ---

// Add the same default value here.

function DietMonitor({ nutrientTotals = { calories: 0, protein: 0, carbs: 0, fat: 0 }, onAnalysisUpdate }) {



return (

<section className="charts-section">
    <h2 className="section-title">Nutrients Monitor</h2>
    <div className="charts-grid">
        <div className="chart-card">
            <h3>1. Breakfast</h3>
            <MealAnalyzer onAnalysisComplete={(result) => onAnalysisUpdate('breakfast', result)} />

            </div>
            <div className="chart-card">
                <h3>2. Lunch</h3>
                <MealAnalyzer onAnalysisComplete={(result) => onAnalysisUpdate('lunch', result)} />

                </div>
                <div className="chart-card">
                    <h3>3. Dinner</h3>
                    <MealAnalyzer onAnalysisComplete={(result) => onAnalysisUpdate('dinner', result)} />

                    </div>
                    <div className="chart-card">
                        <h3>4. Total Nutrients</h3>
                        <div className="totals-list">
                            {/* These lines are now safe because nutrientTotals is never undefined */}
                            <div className="totals-list-item">
                                <span>Total Calories</span>
                                <strong>{nutrientTotals.calories.toFixed(1)} kcal</strong>
                                </div>
                                <div className="totals-list-item">
                                    <span>Total Protein</span>
                                    <strong>{nutrientTotals.protein.toFixed(1)} g</strong>
                                    </div>
                                    <div className="totals-list-item">
                                        <span>Total Carbohydrates</span>
                                        <strong>{nutrientTotals.carbs.toFixed(1)} g</strong>
                                        </div>
                                        <div className="totals-list-item">
                                            <span>Total Fat</span>
                                            <strong>{nutrientTotals.fat.toFixed(1)} g</strong>
                                            </div>
                                            </div>
                                            </div>
                                            </div>
            </section>
    );
}

export default DietMonitor;
