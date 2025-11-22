// AvatarSetup.jsx
import React, { useState, useRef } from 'react';

const COLORS = {
  bg: '#06060D',
  pink: '#FF3BD4',
  orange: '#FFA726',
  lightPink: '#FF6EC7',
};

const styles = {
  page: {
    background: `linear-gradient(135deg, ${COLORS.bg} 0%, #2a0d1a 100%)`,
    backgroundImage: `radial-gradient(circle at 50% 30%, rgba(255,59,212,0.12) 0%, transparent 35%)`,
  },
  button: {
    background: `linear-gradient(90deg, ${COLORS.pink}, ${COLORS.lightPink})`,
    boxShadow: `0 10px 30px rgba(255,59,212,0.25)`,
  },
  avatar: {
    border: '3px solid rgba(255,255,255,0.2)',
  },
};

const Logo = ({ className }) => (
  <div className={className}>
    <svg width="132" height="72" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g7" x1="0" x2="1">
          <stop offset="0%" stopColor="#7A2FF3" />
          <stop offset="50%" stopColor="#FF3BD4" />
          <stop offset="100%" stopColor="#FFA726" />
        </linearGradient>
      </defs>
      <g transform="translate(0,6)">
        <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g7)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
        <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="40" style={{fill:'url(#g7)'}}>miyraa</text>
      </g>
    </svg>
  </div>
);

const DefaultAvatar = () => (
  <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="30" r="12" fill="white" opacity="0.8" />
      <path d="M 20 70 Q 40 50 60 70" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" />
    </svg>
  </div>
);

export default function AvatarSetup({ onBack, onContinue }) {
  const [avatar, setAvatar] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleContinue = () => {
    onContinue?.();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <Logo className="mb-8" />

          <h1 className="text-white font-extrabold text-4xl mb-12">Avatar Setup</h1>

          <div className="mb-8 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full overflow-hidden" style={styles.avatar}>
              {avatar ? (
                <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <DefaultAvatar />
              )}
            </div>
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <button
            type="button"
            onClick={handleUpload}
            className="w-full py-4 rounded-xl text-white text-xl font-semibold mb-4 transition-transform hover:scale-105"
            style={styles.button}
          >
            Upload a Photo
          </button>

          <p className="text-gray-400 text-sm mb-8">Set a default avatar later if needed</p>

          <button
            type="button"
            onClick={handleContinue}
            className="w-full py-4 rounded-xl text-white text-xl font-semibold mb-6 transition-transform hover:scale-105"
            style={styles.button}
          >
            {avatar ? 'Continue' : 'Skip for now'}
          </button>

          <button onClick={onBack} className="text-gray-400 text-sm hover:text-white transition-colors">
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

