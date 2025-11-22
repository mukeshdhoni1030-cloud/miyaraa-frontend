// OTPVerification.jsx
import React, { useState, useRef, useEffect } from 'react';

const COLORS = {
  bg: '#06060D',
  purple: '#7A2FF3',
  pink: '#FF3BD4',
  blue: '#3B82F6',
};

const styles = {
  page: {
    background: COLORS.bg,
    backgroundImage: `radial-gradient(circle at 50% 20%, rgba(122,47,243,0.1) 0%, transparent 30%)`,
  },
  input: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(122,47,243,0.3)',
    boxShadow: '0 0 10px rgba(122,47,243,0.1)',
  },
  button: {
    background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.purple})`,
    boxShadow: `0 10px 30px rgba(59,130,246,0.25)`,
  },
};

export default function OTPVerification({ onBack, onVerify }) {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 4);
    const newOtp = [...otp];
    pastedData.split('').forEach((char, i) => {
      if (i < 4 && /^\d$/.test(char)) {
        newOtp[i] = char;
      }
    });
    setOtp(newOtp);
    const nextIndex = Math.min(pastedData.length, 3);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerify = () => {
    if (otp.every(digit => digit !== '')) {
      onVerify?.();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={styles.page}>
      <div className="w-full max-w-md text-center px-6 py-12">
        <div className="flex flex-col items-center">
          <h1 className="text-white font-extrabold text-4xl mb-4">Verify OTP</h1>
          <p className="text-gray-300 text-base mb-10">Please enter the 4-digit code sent to you</p>

          <div className="flex gap-3 justify-center mb-8">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-16 h-16 rounded-xl text-center text-white text-2xl font-bold outline-none transition-all"
                style={styles.input}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleVerify}
            className="w-full py-4 rounded-xl text-white text-xl font-semibold mb-6 transition-transform hover:scale-105"
            style={styles.button}
            disabled={!otp.every(digit => digit !== '')}
          >
            Verify
          </button>

          <button onClick={onBack} className="text-gray-400 text-sm hover:text-white transition-colors">
            Resend
          </button>
        </div>
      </div>
    </div>
  );
}

