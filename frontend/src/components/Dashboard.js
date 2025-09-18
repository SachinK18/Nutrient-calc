import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

import './Dashboard.css';



function Dashboard() {
    const { user } = useAuth();
    const [canDownload, setCanDownload] = useState(false);
    
    const username = user ? user.username || 'User' : 'User';
    const email = user ? user.email || 'user@example.com' : 'user@example.com';
    const initial = username.charAt(0).toUpperCase();

    const handleDownloadDiet = () => {
      if (window.generateDietPDF) {
        window.generateDietPDF();
      }
    };

    useEffect(() => {
      const checkDietPlan = () => {
        if (window.hasDietPlan) {
          setCanDownload(window.hasDietPlan());
        } else {
          setCanDownload(false);
        }
      };

      // Check initially
      checkDietPlan();

      // Check every 2 seconds for changes
      const interval = setInterval(checkDietPlan, 2000);

      return () => clearInterval(interval);
    }, []);

    return (
    <section className="dashboard-container">
         {/* Card 1: User Profile */}
        <div className="dashboard-card">
        <div className="card-header">

        <div className="avatar-small">{initial}</div><div>
            <div className="card-description">User Profile</div>
            <div className="card-title">{username}</div>
            <div className="card-subtitle">{email}</div>
            </div>
            </div></div>
            {/* Card 2: AI Analysis */}
            <div className="dashboard-card"><div className="card-header">
                <div className="icon-small-green">
                    {/* AI/Brain Icon SVG */}
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"></path></svg>
                    </div>
                    <div>
                        <div className="card-title ">AI-Powered Analysis</div>
                        <div className="card-subtitle">Health - Monitor</div>
                        </div>
                        </div>
                    </div>
                    {/* Card 3: Report */}
                    <div className="dashboard-card">
                        <div className="card-header">
                            <div className="icon-small-green">
                                {/* Document Icon SVG */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                <div>
                        <div className="card-title">Analysis Report</div>
                        <div className="card-subtitle">Diet Plan</div>
                        </div>
                        </div>
                        <button 
                          className={`card-button ${canDownload ? 'enabled' : ''}`}
                          id="download-diet-btn" 
                          onClick={handleDownloadDiet}
                          disabled={!canDownload}
                        >
                          📄 {canDownload ? 'Download Diet Plan' : 'Generate Diet Plan First'}
                        </button>
                        </div>
    </section>
);
}
export default Dashboard;
