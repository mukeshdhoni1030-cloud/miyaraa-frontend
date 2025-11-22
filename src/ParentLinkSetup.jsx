// ParentLinkSetup.jsx
import React, { useState, useEffect } from 'react';

const COLORS = {
  bg: '#06060D',
  blue: '#1E3A5F',
  lightBlue: '#3B82F6',
  darkBlue: '#0F1B2E',
};

const styles = {
  page: {
    background: `linear-gradient(135deg, ${COLORS.darkBlue} 0%, ${COLORS.blue} 100%)`,
  },
  button: {
    background: COLORS.lightBlue,
    boxShadow: `0 10px 30px rgba(59,130,246,0.25)`,
  },
};

const Logo = ({ className }) => (
  <div className={className}>
    <svg width="132" height="72" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g6" x1="0" x2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <g transform="translate(0,6)">
        <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g6)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
        <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="40" style={{fill:'url(#g6)'}}>miyraa</text>
      </g>
    </svg>
  </div>
);

// Simple QR Code placeholder (in production, use a QR code library like qrcode.react)
const QRCodePlaceholder = () => {
  // Deterministic pattern for QR code placeholder
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
    [1,0,1,0,1,1,1,1,0,1,1,1,1,0,1,0,1],
    [0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
  ];

  return (
    <div className="w-64 h-64 bg-white p-4 rounded-lg flex items-center justify-center">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(17, 1fr)', gap: '2px' }}>
        {pattern.flat().map((cell, i) => (
          <div
            key={i}
            className={cell === 1 ? 'bg-black' : 'bg-white'}
            style={{ width: '10px', height: '10px' }}
          />
        ))}
      </div>
    </div>
  );
};

export default function ParentLinkSetup({ onBack, onInvite }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <Logo className="mb-10" />

          <h1 className="text-white font-extrabold text-4xl mb-3">Parent Link Setup</h1>
          <p className="text-gray-300 text-base mb-10">Invite a parent or guardian using the QR code</p>

          <div className="mb-10 flex items-center justify-center">
            <QRCodePlaceholder />
          </div>

          <button
            type="button"
            onClick={onInvite}
            className="w-full py-4 rounded-xl text-white text-xl font-semibold mb-4 transition-transform hover:scale-105"
            style={styles.button}
          >
            Invite Parent
          </button>

          <button
            type="button"
            onClick={onInvite}
            className="text-gray-300 text-sm hover:text-white transition-colors mb-2"
          >
            Skip for now
          </button>

          <p className="text-gray-300 text-sm">Child-Guardian network</p>
        </div>
      </div>
    </div>
  );
}

