import React, { useState, useRef } from 'react';
import './MealAnalyzer.css';

function MealAnalyzer({ onAnalysisComplete }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setAnalysisResult(null);
            setError('');
            if (onAnalysisComplete) {
                onAnalysisComplete(null);
            }
        }
    };

    const handleAnalyzeClick = async () => {
        if (!selectedFile) {
            alert('Please select an image first!');
            return;
        }
        setIsLoading(true);
        setAnalysisResult(null);
        setError('');
        if (onAnalysisComplete) {
            onAnalysisComplete(null);
        }

        const formData = new FormData();
        formData.append('image', selectedFile);
        try {
            const response = await fetch('http://127.0.0.1:5000/analyze', {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();
            if (response.ok) {
                setAnalysisResult(data);
                if (onAnalysisComplete) {
                    onAnalysisComplete(data);
                }
            } else {
                setError(data.error || 'An unknown error occurred.');
            }
        } catch (err) {
            setError('Failed to connect to the server. Please ensure the backend is running.');
            console.error('Fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="meal-analyzer-container">
            <div className="upload-area">
                <input
                    type="file"
                    accept="image/*"
                    hidden
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />
                <button className="select-image-btn" onClick={() => fileInputRef.current.click()}>
                    Select Image
                </button>
                <p className="file-name">{selectedFile ? selectedFile.name : 'No file chosen'}</p>
            </div>
            <button
                className="analyze-meal-btn"
                onClick={handleAnalyzeClick}
                disabled={!selectedFile || isLoading}
            >
                {isLoading ? 'Analyzing...' : 'Analyze Meal'}
            </button>
            <div className="result-wrapper">
                {isLoading && <div className="loader"></div>}
                {error && <div className="error-message">{error}</div>}
                {analysisResult && (
                    <div className="results-area">
                        {analysisResult.error ? (
                            <div className="error-message">{analysisResult.error}</div>
                        ) : (
                            <div>
                                <h4 className="food-name">{analysisResult.food_name}</h4>
                                <ul className="nutrient-list">
                                    <li><strong>Calories:</strong> {analysisResult.nutrients.calories} kcal</li>
                                    <li><strong>Protein:</strong> {analysisResult.nutrients.protein_grams} g</li>
                                    <li><strong>Carbohydrates:</strong> {analysisResult.nutrients.carbohydrates_grams} g</li>
                                    <li><strong>Fat:</strong> {analysisResult.nutrients.fat_grams} g</li>
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MealAnalyzer;
