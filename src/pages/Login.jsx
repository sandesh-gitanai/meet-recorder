import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, LogIn } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="login-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card login-card"
            >
                <div className="login-header">
                    <div className="logo-icon">
                        <LogIn size={32} color="#6366f1" />
                    </div>
                    <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                    <p className="subtitle">{isLogin ? 'Please enter your details' : 'Join the meet recorder'}</p>
                </div>

                <form className="login-form" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                    {!isLogin && (
                        <div className="input-group">
                            <label><User size={16} /> Full Name</label>
                            <input type="text" className="input-field" placeholder="John Doe" required />
                        </div>
                    )}
                    <div className="input-group">
                        <label><Mail size={16} /> Email Address</label>
                        <input type="email" className="input-field" placeholder="you@example.com" required />
                    </div>
                    <div className="input-group">
                        <label><Lock size={16} /> Password</label>
                        <input type="password" className="input-field" placeholder="••••••••" required />
                    </div>

                    <button type="submit" className="btn-primary login-btn">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <div className="toggle-auth">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                    <button onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? 'Sign up' : 'Log in'}
                    </button>
                </div>
            </motion.div>

            <style jsx>{`
        .login-container {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at top left, #1e293b, #0f172a);
        }
        .login-card {
          width: 100%;
          max-width: 400px;
          padding: 40px;
        }
        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .logo-icon {
          background: rgba(99, 102, 241, 0.1);
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }
        h1 { font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; }
        .subtitle { color: var(--text-muted); font-size: 0.9rem; }
        .input-group { margin-bottom: 20px; }
        .input-group label { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 0.9rem; color: var(--text-muted); }
        .login-btn { width: 100%; margin-top: 12px; }
        .toggle-auth { text-align: center; margin-top: 24px; font-size: 0.9rem; color: var(--text-muted); }
        .toggle-auth button { background: none; border: none; color: var(--primary); font-weight: 600; cursor: pointer; padding: 0 4px; }
      `}</style>
        </div>
    );
};

export default Login;
