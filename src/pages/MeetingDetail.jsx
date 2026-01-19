import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, Sparkles, User, Bot, Play, Pause, SkipForward, SkipBack, Settings } from 'lucide-react';

const MeetingDetail = ({ meeting, onBack }) => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: "Hello! I'm your AI Meeting Assistant. I've analyzed this recording. How can I help you today?" },
        { id: 2, type: 'bot', text: "I can summarize the key points, list action items, or answer specific questions about the discussion." }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMsg = { id: Date.now(), type: 'user', text: input };
        setMessages([...messages, newMsg]);
        setInput('');

        // Mock bot response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                type: 'bot',
                text: `Based on the "${meeting.title}" recording, I can confirm that ${input.includes('action') ? 'the main action item was to follow up with the design team by next Tuesday.' : 'this was discussed in the second half of the meeting.'}`
            }]);
        }, 1000);
    };

    return (
        <div className="viewer-container">
            <div className="main-content">
                <header className="viewer-header">
                    <button className="back-btn" onClick={onBack}>
                        <ArrowLeft size={20} /> Back to Dashboard
                    </button>
                    <h1>{meeting.title}</h1>
                </header>

                <div className="player-section">
                    <div className="video-placeholder">
                        <img src={meeting.thumbnail} alt="Meeting" />
                        <div className="controls-overlay">
                            <div className="player-main-controls">
                                <SkipBack size={24} />
                                <div className="play-btn"><Play size={32} fill="white" /></div>
                                <SkipForward size={24} />
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill"></div>
                            </div>
                        </div>
                    </div>

                    <div className="meeting-info glass-card">
                        <h3>Meeting Summary</h3>
                        <p>This meeting focused on the initial planning for Q1 projects. Core topics included budget allocation, team roles, and high-level milestones for the next 3 months.</p>
                        <div className="tags">
                            <span className="tag">Strategy</span>
                            <span className="tag">Planning</span>
                            <span className="tag">Q1 Outlook</span>
                        </div>
                    </div>
                </div>
            </div>

            <aside className="agent-sidebar glass-card">
                <div className="sidebar-header">
                    <div className="agent-avatar">
                        <Sparkles size={18} color="#6366f1" />
                    </div>
                    <div>
                        <h2>AI Assistant</h2>
                        <p>Active on recording</p>
                    </div>
                    <Settings size={18} className="settings-icon" />
                </div>

                <div className="chat-messages">
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, x: msg.type === 'bot' ? -10 : 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`message ${msg.type}`}
                            >
                                <div className="msg-icon">
                                    {msg.type === 'bot' ? <Bot size={14} /> : <User size={14} />}
                                </div>
                                <div className="msg-text">
                                    {msg.text}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <form className="chat-input" onSubmit={handleSend}>
                    <input
                        type="text"
                        placeholder="Ask anything about this meeting..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button type="submit">
                        <Send size={18} />
                    </button>
                </form>
            </aside>

            <style jsx>{`
        .viewer-container {
          display: grid;
          grid-template-columns: 1fr 350px;
          height: 100vh;
          background: #0f172a;
        }
        .main-content {
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
        }
        .viewer-header {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .back-btn {
          background: none; border: none; color: var(--text-muted);
          display: flex; align-items: center; gap: 8px; cursor: pointer;
          font-size: 0.9rem; width: fit-content;
        }
        .back-btn:hover { color: var(--text-main); }
        .viewer-header h1 { font-size: 1.8rem; font-weight: 700; }

        .player-section { display: flex; flex-direction: column; gap: 24px; }
        .video-placeholder {
          position: relative;
          aspect-ratio: 16/9;
          background: #000;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
        }
        .video-placeholder img { width: 100%; height: 100%; object-fit: cover; opacity: 0.6; }
        .controls-overlay {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 32px;
          background: linear-gradient(transparent, rgba(0,0,0,0.8));
          display: flex; flex-direction: column; align-items: center; gap: 20px;
        }
        .player-main-controls { display: flex; align-items: center; gap: 32px; color: white; }
        .play-btn {
          width: 56px; height: 56px; background: var(--primary);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          cursor: pointer;
        }
        .progress-bar { width: 100%; height: 4px; background: rgba(255,255,255,0.2); border-radius: 2px; }
        .progress-fill { width: 40%; height: 100%; background: var(--primary); border-radius: 2px; }

        .meeting-info { padding: 24px; }
        .meeting-info h3 { margin-bottom: 12px; font-size: 1.1rem; }
        .meeting-info p { color: var(--text-muted); line-height: 1.6; margin-bottom: 20px; }
        .tags { display: flex; gap: 10px; }
        .tag {
          padding: 6px 12px; border-radius: 20px;
          background: rgba(99, 102, 241, 0.1); border: 1px solid var(--primary);
          color: var(--primary); font-size: 0.8rem; font-weight: 500;
        }

        .agent-sidebar {
          border-left: 1px solid var(--glass-border); border-radius: 0;
          display: flex; flex-direction: column; background: rgba(15, 23, 42, 0.8);
        }
        .sidebar-header {
          padding: 24px; border-bottom: 1px solid var(--glass-border);
          display: flex; align-items: center; gap: 12px;
        }
        .agent-avatar {
          width: 40px; height: 40px; border-radius: 12px;
          background: rgba(99, 102, 241, 0.1);
          display: flex; align-items: center; justify-content: center;
        }
        .sidebar-header h2 { font-size: 1rem; font-weight: 600; }
        .sidebar-header p { font-size: 0.8rem; color: #10b981; }
        .settings-icon { margin-left: auto; color: var(--text-muted); cursor: pointer; }

        .chat-messages { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 20px; }
        .message { display: flex; gap: 12px; max-width: 90%; }
        .message.bot { align-self: flex-start; }
        .message.user { align-self: flex-end; flex-direction: row-reverse; }
        .msg-icon {
          width: 28px; height: 28px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
          background: var(--glass-bg); color: var(--text-muted);
        }
        .user .msg-icon { background: var(--primary); color: white; }
        .msg-text {
          padding: 12px 16px; border-radius: 12px; font-size: 0.9rem; line-height: 1.4;
          background: var(--glass-bg); border: 1px solid var(--glass-border);
        }
        .user .msg-text { background: var(--primary); color: white; border: none; }

        .chat-input {
          padding: 24px; border-top: 1px solid var(--glass-border);
          display: flex; gap: 12px;
        }
        .chat-input input {
          flex: 1; background: var(--bg-dark); border: 1px solid var(--glass-border);
          padding: 12px 16px; border-radius: 12px; color: white; outline: none;
        }
        .chat-input button {
          width: 44px; height: 44px; background: var(--primary); border: none;
          border-radius: 12px; color: white; display: flex; align-items: center; justify-content: center;
          cursor: pointer;
        }
      `}</style>
        </div>
    );
};

export default MeetingDetail;
