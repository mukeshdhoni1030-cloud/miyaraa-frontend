// FaceVerification.jsx
import React from 'react';

const COLORS = {
  bg: '#06060D',
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  orange: '#FFA726',
  blue: '#3B82F6',
};

const styles = {
  page: {
    background: `linear-gradient(135deg, ${COLORS.bg} 0%, #1a0d2e 100%)`,
    backgroundImage: `radial-gradient(circle at 50% 30%, rgba(122,47,243,0.12) 0%, transparent 35%)`,
  },
  button: {
    background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.blue})`,
    boxShadow: `0 10px 30px rgba(122,47,243,0.25)`,
  },
  faceIcon: {
    border: '2px solid rgba(255,255,255,0.2)',
  },
};

const Logo = ({ className }) => (
  <div className={className}>
    <svg width="132" height="72" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g4" x1="0" x2="1">
          <stop offset="0%" stopColor="#7A2FF3" />
          <stop offset="50%" stopColor="#FF3BD4" />
          <stop offset="100%" stopColor="#FFA726" />
        </linearGradient>
      </defs>
      <g transform="translate(0,6)">
        <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g4)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
        <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="40" style={{fill:'url(#g4)'}}>miyraa</text>
      </g>
    </svg>
  </div>
);

const FaceIcon = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
    <circle cx="70" cy="80" r="8" fill="white" opacity="0.6" />
    <circle cx="130" cy="80" r="8" fill="white" opacity="0.6" />
    <path d="M 70 120 Q 100 140 130 120" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
    <path d="M 60 50 Q 100 30 140 50" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
  </svg>
);

export default function FaceVerification({ onBack, onBegin }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <Logo className="mb-8" />

          <h1 className="text-white font-extrabold text-4xl mb-3">FACE VERIFICATION</h1>
          <p className="text-gray-300 text-sm mb-12">Liveness, Angle scan</p>

          <div className="mb-8 flex items-center justify-center">
            <div className="w-64 h-64 rounded-3xl flex items-center justify-center" style={styles.faceIcon}>
              <FaceIcon />
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-12">Real-person validation</p>

          <button
            type="button"
            onClick={onBegin}
            className="w-full py-4 rounded-xl text-white text-xl font-semibold transition-transform hover:scale-105"
            style={styles.button}
          >
            Begin
          </button>
        </div>
      </div>
    </div>
  );
}

