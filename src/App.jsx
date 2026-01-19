import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MeetingDetail from './pages/MeetingDetail';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const handleLogin = () => {
    setUser({ name: 'Demo User', email: 'demo@example.com' });
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedMeeting(null);
  };

  const handleSelectMeeting = (meeting) => {
    setSelectedMeeting(meeting);
  };

  const handleBackToDashboard = () => {
    setSelectedMeeting(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (selectedMeeting) {
    return <MeetingDetail meeting={selectedMeeting} onBack={handleBackToDashboard} />;
  }

  return (
    <div className="app-layout">
      <Dashboard onSelectMeeting={handleSelectMeeting} onLogout={handleLogout} />

      <style jsx>{`
        .app-layout {
          min-height: 100vh;
          background-color: var(--bg-dark);
          color: var(--text-main);
        }
      `}</style>
    </div>
  );
}

export default App;
