// AuthLanding.jsx
import React from 'react';

const COLORS = {
  bgStart: '#0f3a66',
  bgEnd: '#1e73b8',
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  orange: '#FFA726',
};

const styles = {
  page: {
    background: `linear-gradient(135deg, ${COLORS.bgStart} 0%, ${COLORS.bgEnd} 100%)`,
  },
  signup: {
    background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.pink}, ${COLORS.orange})`,
    boxShadow: `0 10px 30px rgba(255,59,212,0.18)`
  },
  ghostGlow: {
    boxShadow: `0 6px 22px rgba(58,125,255,0.14)`
  }
};

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path fill="#4285F4" d="M533.5 278.4c0-18.5-1.6-36.3-4.6-53.6H272v101.3h146.9c-6.3 34-25 62.8-53.4 82v68.1h86.1c50.5-46.5 80-115 80-197.8z"/>
    <path fill="#34A853" d="M272 544.3c72.9 0 134.2-24.2 178.9-65.6l-86.1-68.1c-24 16.1-54.6 25.6-92.8 25.6-71 0-131.2-47.8-152.6-112.1H29.6v70.6C74.5 490 167.6 544.3 272 544.3z"/>
    <path fill="#FBBC05" d="M119.4 325.1c-11.2-33.2-11.2-68.8 0-102l-89.8-70.6C7.7 201.8 0 238.6 0 278.4s7.7 76.6 29.6 125.9l89.8-70.6z"/>
    <path fill="#EA4335" d="M272 108.2c39.6-.6 75.2 13.6 103.1 39.1l77.5-77.5C404.9 24.6 344.6 0 272 0 167.6 0 74.5 54.3 29.6 138.4l89.8 70.6C140.8 156 201 108.2 272 108.2z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 96.1 96.1" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path fill="#1877F2" d="M72.1 0H24C10.7 0 0 10.7 0 24v48.1c0 13.3 10.7 24 24 24h48.1c13.3 0 24-10.7 24-24V24C96.1 10.7 85.4 0 72.1 0z"/>
    <path fill="#FFF" d="M66.1 48.9l2.8-18.2H50.6V25.8c0-4.1 1.6-8 9-8h9.6V3.1c-1.6-.2-7-0.7-13.3-0.7-13.2 0-22.3 8-22.3 22.7v12.9H26.2v18.2h12.4v44.9c15.5-4.6 27-16.9 27-16.9V48.9H66.1z"/>
  </svg>
);

export default function AuthLanding({ onBack, onSignUp, onLogin }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-14">
        <div className="flex flex-col items-center">
          <div className="mb-6">
            {/* small logo */}
            <svg width="120" height="60" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <defs>
                <linearGradient id="g2" x1="0" x2="1">
                  <stop offset="0%" stopColor="#7A2FF3" />
                  <stop offset="50%" stopColor="#FF3BD4" />
                  <stop offset="100%" stopColor="#FFA726" />
                </linearGradient>
              </defs>
              <g transform="translate(0,6)">
                <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g2)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
                <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="32" style={{fill:'url(#g2)'}}>miyraa</text>
              </g>
            </svg>
          </div>

          <h2 className="text-white font-extrabold text-3xl mb-2">Welcome to Miyraa</h2>
          <p className="text-blue-100/70 mb-8">Please log in or sign up to continue</p>

          <div className="flex space-x-4 mb-6">
            <button onClick={onLogin} className="px-6 py-3 rounded-xl text-white bg-transparent border border-transparent text-lg" style={{...styles.ghostGlow, borderColor: 'rgba(255,255,255,0.06)'}}>
              Log in
            </button>

            <button onClick={onSignUp} className="px-6 py-3 rounded-xl text-white text-lg" style={styles.signup}>
              Sign up
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <button className="flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white/6 text-white text-base w-80 mx-auto" style={{backdropFilter: 'blur(6px)'}}> 
              <GoogleIcon />
              <span>Log in with Google</span>
            </button>

            <button className="flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white/6 text-white text-base w-80 mx-auto" style={{backdropFilter: 'blur(6px)'}}> 
              <FacebookIcon />
              <span>Log in with Facebook</span>
            </button>
          </div>

          {onBack && (
            <button onClick={onBack} className="mt-6 text-sm text-white/60 underline">Back</button>
          )}
        </div>
      </div>
    </div>
  );
}
