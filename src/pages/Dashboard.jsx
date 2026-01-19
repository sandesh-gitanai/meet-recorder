import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, Clock, Video, ChevronRight, LogOut, Plus } from 'lucide-react';

const MOCK_MEETINGS = [
    { id: 1, title: "Product Strategy Sync", date: "Jan 18, 2026", duration: "45m", thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "Q1 Design Review", date: "Jan 17, 2026", duration: "1h 12m", thumbnail: "https://images.unsplash.com/photo-1522071823916-419756050c8c?auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Frontend Architecture Discussion", date: "Jan 15, 2026", duration: "32m", thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Weekly Standup", date: "Jan 14, 2026", duration: "15m", thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" },
];

const Dashboard = ({ onSelectMeeting, onLogout }) => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="dashboard-container">
            <header className="dash-header">
                <div className="header-left">
                    <h1>My Meetings</h1>
                    <p>You have {MOCK_MEETINGS.length} recordings available</p>
                </div>
                <div className="header-right">
                    <button className="btn-secondary" onClick={onLogout}>
                        <LogOut size={18} /> Logout
                    </button>
                    <button className="btn-primary">
                        <Plus size={18} /> New Recording
                    </button>
                </div>
            </header>

            <div className="dash-search">
                <div className="search-wrapper">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search meetings..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="meetings-grid">
                {MOCK_MEETINGS.map((meeting, index) => (
                    <motion.div
                        key={meeting.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card meeting-card"
                        onClick={() => onSelectMeeting(meeting)}
                    >
                        <div className="card-image">
                            <img src={meeting.thumbnail} alt={meeting.title} />
                            <div className="play-overlay">
                                <Video size={32} />
                            </div>
                        </div>
                        <div className="card-content">
                            <h3>{meeting.title}</h3>
                            <div className="card-meta">
                                <span><Calendar size={14} /> {meeting.date}</span>
                                <span><Clock size={14} /> {meeting.duration}</span>
                            </div>
                            <button className="view-link">
                                View Recording <ChevronRight size={16} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <style jsx>{`
        .dashboard-container {
          padding: 40px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .dash-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .header-left h1 { font-size: 2rem; font-weight: 700; margin-bottom: 4px; }
        .header-left p { color: var(--text-muted); }
        .header-right { display: flex; gap: 12px; }
        .btn-secondary {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-main);
          border: 1px solid var(--glass-border);
          padding: 10px 18px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-secondary:hover { background: rgba(255, 255, 255, 0.1); }
        .btn-primary { display: flex; align-items: center; gap: 8px; }

        .dash-search { margin-bottom: 32px; }
        .search-wrapper {
          position: relative;
          max-width: 400px;
        }
        .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
        .search-wrapper input {
          width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          padding: 12px 12px 12px 48px;
          color: white;
          outline: none;
        }

        .meetings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
        .meeting-card {
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.2s, background 0.2s;
        }
        .meeting-card:hover { transform: translateY(-4px); background: rgba(255, 255, 255, 0.05); }
        .card-image { position: relative; height: 160px; }
        .card-image img { width: 100%; height: 100%; object-fit: crop; }
        .play-overlay {
          position: absolute; inset: 0; background: rgba(0, 0, 0, 0.4);
          display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s;
        }
        .meeting-card:hover .play-overlay { opacity: 1; }
        .card-content { padding: 20px; }
        .card-content h3 { font-size: 1.1rem; margin-bottom: 12px; font-weight: 600; }
        .card-meta { display: flex; gap: 16px; margin-bottom: 20px; color: var(--text-muted); font-size: 0.85rem; }
        .card-meta span { display: flex; align-items: center; gap: 6px; }
        .view-link {
          background: none; border: none; color: var(--primary); font-weight: 600;
          display: flex; align-items: center; gap: 4px; cursor: pointer; padding: 0;
        }
      `}</style>
        </div>
    );
};

export default Dashboard;
