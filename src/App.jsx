// Welcome screen for Miyraa (matches provided visual)
import React, { useState } from 'react';
import AuthLanding from './AuthLanding';
import PhoneEntry from './PhoneEntry';
import OTPVerification from './OTPVerification';
import NameSetup from './NameSetup';
import FaceVerification from './FaceVerification';
import AgeConfirmation from './AgeConfirmation';
import ParentLinkSetup from './ParentLinkSetup';
import AvatarSetup from './AvatarSetup';
import MoodCalibration from './MoodCalibration';

const COLORS = {
  bgPrimary: '#06060D',
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  orange: '#FFA726',
};

const styles = {
  page: {
    background: COLORS.bgPrimary,
    backgroundImage: `radial-gradient(circle at 30% 10%, rgba(122,47,243,0.08) 0%, transparent 25%), radial-gradient(circle at 80% 80%, rgba(255,59,212,0.04) 0%, transparent 20%)`,
  },
  logoGradientText: {
    background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.pink}, ${COLORS.orange})`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent'
  },
  cta: {
    background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.pink}, ${COLORS.orange})`,
    boxShadow: `0 12px 30px rgba(122,47,243,0.25)`
  }
};

const Logo = ({ className }) => (
  <div className={className}>
    <svg width="132" height="72" viewBox="0 0 132 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stopColor="#7A2FF3" />
          <stop offset="50%" stopColor="#FF3BD4" />
          <stop offset="100%" stopColor="#FFA726" />
        </linearGradient>
      </defs>
      <g transform="translate(0,6)">
        <path d="M26 6c12-10 28-10 40 0 12 10 28 10 40 0" stroke="url(#g1)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.95" />
        <text x="0" y="56" fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto" fontWeight="700" fontSize="40" style={{fill:'url(#g1)'}}>miyraa</text>
      </g>
    </svg>
  </div>
);

export default function App() {
  const [view, setView] = useState('welcome');

  // Navigation flow: welcome -> auth -> phone -> otp -> name -> face -> age -> parent -> avatar -> mood
  if (view === 'auth') {
    return (
      <AuthLanding
        onBack={() => setView('welcome')}
        onSignUp={() => setView('phone')}
        onLogin={() => setView('phone')}
      />
    );
  }
  if (view === 'phone') {
    return <PhoneEntry onBack={() => setView('auth')} onContinue={() => setView('otp')} />;
  }
  if (view === 'otp') {
    return <OTPVerification onBack={() => setView('phone')} onVerify={() => setView('name')} />;
  }
  if (view === 'name') {
    return <NameSetup onBack={() => setView('otp')} onContinue={() => setView('face')} />;
  }
  if (view === 'face') {
    return <FaceVerification onBack={() => setView('name')} onBegin={() => setView('age')} />;
  }
  if (view === 'age') {
    return (
      <AgeConfirmation
        onBack={() => setView('face')}
        onConfirm={() => setView('parent')}
        onParent={() => setView('parent')}
      />
    );
  }
  if (view === 'parent') {
    return <ParentLinkSetup onBack={() => setView('age')} onInvite={() => setView('avatar')} />;
  }
  if (view === 'avatar') {
    return <AvatarSetup onBack={() => setView('parent')} onContinue={() => setView('mood')} />;
  }
  if (view === 'mood') {
    return <MoodCalibration onBack={() => setView('avatar')} onBegin={() => alert('Setup complete!')} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-lg text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <Logo className="mb-6" />

          <h1 className="text-white font-extrabold leading-tight" style={{fontSize: '48px'}}>
            Welcome to Miyraa
          </h1>

          <p className="mt-3 text-gray-300 text-lg">
            Connect with yourself
          </p>

          <button
            type="button"
            onClick={() => setView('auth')}
            className="mt-8 px-12 py-4 rounded-full text-white text-xl font-semibold transition-transform duration-200"
            style={styles.cta}
          >
            Get Started
          </button>

          <p className="mt-6 text-gray-400">
            Already have an account? <button onClick={() => setView('auth')} className="text-white font-medium underline">Log in</button>
          </p>
        </div>
      </div>
    </div>
  );
}