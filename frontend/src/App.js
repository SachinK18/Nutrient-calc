import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Charts from './components/Charts';
import DietMonitor from './components/DietMonitor';
import DietPlanGenerator from './components/DietPlanGenerator';
import './App.css';

const MainAppContent = ({ mealResults, handleAnalysisUpdate, totals }) => {
  return (
    <>
      <Dashboard />
      <Charts nutrientTotals={totals} />
      <DietMonitor
        nutrientTotals={totals}
        onAnalysisUpdate={handleAnalysisUpdate}
      />
      <DietPlanGenerator />
    </>
  );
};

const MainApp = () => {
  const [mealResults, setMealResults] = React.useState({
    breakfast: null,
    lunch: null,
    dinner: null,
  });

  const handleAnalysisUpdate = (mealType, result) => {
    setMealResults(prevResults => ({
      ...prevResults,
      [mealType]: result,
    }));
  };

  const totals = React.useMemo(() => {
    const nutrientTotals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    };
    Object.values(mealResults).forEach(result => {
      if (result && result.nutrients && !result.error) {
        nutrientTotals.calories += result.nutrients.calories || 0;
        nutrientTotals.protein += result.nutrients.protein_grams || 0;
        nutrientTotals.carbs += result.nutrients.carbohydrates_grams || 0;
        nutrientTotals.fat += result.nutrients.fat_grams || 0;
      }
    });
    return nutrientTotals;
  }, [mealResults]);

  return (
    <div className="app-container">
      <Navbar />
      <MainAppContent 
        mealResults={mealResults}
        handleAnalysisUpdate={handleAnalysisUpdate}
        totals={totals}
      />
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <MainApp />
              </ProtectedRoute>
            } 
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
