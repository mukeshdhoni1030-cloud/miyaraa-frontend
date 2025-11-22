// AgeConfirmation.jsx
import React from 'react';

const COLORS = {
  bg: '#06060D',
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  orange: '#FFA726',
};

const styles = {
  page: {
    background: `linear-gradient(135deg, ${COLORS.bg} 0%, #2a1a0d 100%)`,
    backgroundImage: `radial-gradient(circle at 30% 20%, rgba(122,47,243,0.15) 0%, transparent 40%), radial-gradient(circle at 70% 80%, rgba(255,167,38,0.1) 0%, transparent 30%)`,
  },
  button: {
    background: `linear-gradient(90deg, ${COLORS.orange}, #FF8A00)`,
    boxShadow: `0 10px 30px rgba(255,167,38,0.25)`,
  },
};

const Logo = ({ className }) => (
  <div className={className}>
    <svg width="132" height="72" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g5" x1="0" x2="1">
          <stop offset="0%" stopColor="#7A2FF3" />
          <stop offset="50%" stopColor="#FF3BD4" />
          <stop offset="100%" stopColor="#FFA726" />
        </linearGradient>
      </defs>
      <g transform="translate(0,6)">
        <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g5)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
        <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="40" style={{fill:'url(#g5)'}}>miyraa</text>
      </g>
    </svg>
  </div>
);

export default function AgeConfirmation({ onBack, onConfirm, onParent }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <Logo className="mb-12" />

          <h1 className="text-white font-extrabold text-4xl mb-4">Confirm your age</h1>
          <p className="text-gray-300 text-lg mb-12">You must be at least 13 years old.</p>

          <button
            type="button"
            onClick={onConfirm}
            className="w-full py-5 rounded-xl text-white text-xl font-semibold mb-6 transition-transform hover:scale-105"
            style={styles.button}
          >
            I am 13 or older
          </button>

          <button onClick={onParent} className="text-gray-300 text-base hover:text-white transition-colors">
            I'm a parent
          </button>
        </div>
      </div>
    </div>
  );
}

