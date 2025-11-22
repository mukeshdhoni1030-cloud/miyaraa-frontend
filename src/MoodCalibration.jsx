// MoodCalibration.jsx
import React from 'react';

const COLORS = {
  bg: '#06060D',
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  orange: '#FFA726',
  blue: '#3B82F6',
  darkBlue: '#1E3A5F',
};

const styles = {
  page: {
    background: `linear-gradient(135deg, ${COLORS.bg} 0%, ${COLORS.darkBlue} 100%)`,
    backgroundImage: `radial-gradient(circle at 30% 20%, rgba(122,47,243,0.15) 0%, transparent 40%), radial-gradient(circle at 70% 80%, rgba(59,130,246,0.1) 0%, transparent 30%)`,
  },
  button: {
    background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.darkBlue})`,
    boxShadow: `0 10px 30px rgba(59,130,246,0.25)`,
  },
};

const Logo = ({ className }) => (
  <div className={className}>
    <svg width="132" height="72" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g8" x1="0" x2="1">
          <stop offset="0%" stopColor="#7A2FF3" />
          <stop offset="50%" stopColor="#FF3BD4" />
          <stop offset="100%" stopColor="#FFA726" />
        </linearGradient>
      </defs>
      <g transform="translate(0,6)">
        <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g8)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
        <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="40" style={{fill:'url(#g8)'}}>miyraa</text>
      </g>
    </svg>
  </div>
);

export default function MoodCalibration({ onBack, onBegin }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <Logo className="mb-10" />

          <h1 className="text-white font-extrabold text-4xl mb-6">Initial Mood Calibration</h1>
          <p className="text-gray-300 text-base mb-16">Voice or caption to create an emotional baseline</p>

          <button
            type="button"
            onClick={onBegin}
            className="w-full py-4 rounded-xl text-white text-xl font-semibold mb-8 transition-transform hover:scale-105"
            style={styles.button}
          >
            Begin
          </button>

          <button onClick={onBack} className="text-gray-400 text-sm hover:text-white transition-colors">
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

