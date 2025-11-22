// PhoneEntry.jsx
import React, { useState } from 'react';

const COLORS = {
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  orange: '#FFA726',
  bg: '#06060D'
};

const styles = {
  page: {
    background: COLORS.bg,
    backgroundImage: `radial-gradient(circle at 85% 75%, rgba(122,47,243,0.12) 0%, transparent 20%), radial-gradient(circle at 70% 50%, rgba(255,59,212,0.06) 0%, transparent 18%)`
  },
  cta: {
    background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.pink}, ${COLORS.orange})`,
    boxShadow: `0 14px 40px rgba(122,47,243,0.22)`
  },
  input: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)'
  }
};

const FlagIcon = () => (
  <div className="w-8 h-6 rounded-sm overflow-hidden flex items-center justify-center" style={{background: '#fff'}}>
    <div style={{width: '100%', height: '100%', background: 'linear-gradient(90deg,#b22234 0,#3c3b6e 60%, #b22234 100%)'}} />
  </div>
);

export default function PhoneEntry({ onBack, onContinue }) {
  const [countryCode, setCountryCode] = useState('+1');
  const [phone, setPhone] = useState('');

  const handleContinue = () => {
    if (phone.trim()) {
      onContinue?.();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-2xl text-center px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">Enter your phone number</h2>

        <div className="mx-auto max-w-xl">
          <div className="flex items-center rounded-xl p-3" style={styles.input}>
            <div className="flex items-center space-x-3 px-3">
              <FlagIcon />
              <div className="text-white/80 font-semibold">{countryCode}</div>
            </div>

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="flex-1 bg-transparent text-white placeholder-white/40 py-4 px-4 text-lg outline-none"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && phone.trim()) {
                  handleContinue();
                }
              }}
            />
          </div>

          <button
            type="button"
            onClick={handleContinue}
            className="mt-8 w-full py-4 rounded-xl text-white text-xl font-semibold transition-transform hover:scale-105"
            style={styles.cta}
            disabled={!phone.trim()}
          >
            Continue
          </button>

          <div className="mt-6 flex items-center justify-start gap-6 text-sm text-gray-400">
            <button onClick={onBack} className="text-white/80">Back</button>
            <div className="flex-1 text-left text-white/40">Your phone number will not be shared.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
