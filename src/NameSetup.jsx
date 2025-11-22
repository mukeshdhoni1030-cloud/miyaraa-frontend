// NameSetup.jsx
import React, { useState } from 'react';

const COLORS = {
  bg: '#06060D',
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  orange: '#FFA726',
  blue: '#3B82F6',
  lightBlue: '#60A5FA',
};

const styles = {
  page: {
    background: `linear-gradient(135deg, ${COLORS.bg} 0%, #1a0d2e 100%)`,
    backgroundImage: `radial-gradient(circle at 20% 30%, rgba(122,47,243,0.15) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,59,212,0.1) 0%, transparent 30%)`,
  },
  input: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(122,47,243,0.2)',
  },
  button: {
    background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.lightBlue})`,
    boxShadow: `0 10px 30px rgba(59,130,246,0.25)`,
  },
};

const Logo = ({ className }) => (
  <div className={className}>
    <svg width="132" height="72" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g3" x1="0" x2="1">
          <stop offset="0%" stopColor="#7A2FF3" />
          <stop offset="50%" stopColor="#FF3BD4" />
          <stop offset="100%" stopColor="#FFA726" />
        </linearGradient>
      </defs>
      <g transform="translate(0,6)">
        <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g3)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
        <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="40" style={{fill:'url(#g3)'}}>miyraa</text>
      </g>
    </svg>
  </div>
);

export default function NameSetup({ onBack, onContinue }) {
  const [fullName, setFullName] = useState('');

  const handleContinue = () => {
    if (fullName.trim()) {
      onContinue?.();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <Logo className="mb-8" />

          <h1 className="text-black font-extrabold text-4xl mb-3">Name Setup</h1>
          <p className="text-gray-300 text-base mb-10">Please enter your full name</p>

          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="First and last name"
            className="w-full py-4 px-5 rounded-xl text-white placeholder-gray-500 text-lg outline-none mb-8"
            style={styles.input}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && fullName.trim()) {
                handleContinue();
              }
            }}
          />

          <button
            type="button"
            onClick={handleContinue}
            className="w-full py-4 rounded-xl text-white text-xl font-semibold mb-6 transition-transform hover:scale-105"
            style={styles.button}
            disabled={!fullName.trim()}
          >
            Continue
          </button>

          <button onClick={onBack} className="text-gray-400 text-sm hover:text-white transition-colors">
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

