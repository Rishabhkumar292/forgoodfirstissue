"use client";

import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function ShockPage() {
  const [showWarning, setShowWarning] = useState(false);
  const [crackPosition, setCrackPosition] = useState<{ x: number; y: number } | null>(null);
  const [glitching, setGlitching] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [showPopup, setShowPopup] = useState(false);
  const [cursorTrick, setCursorTrick] = useState(false);
  const [phase, setPhase] = useState<'initial' | 'warning' | 'countdown' | 'finale'>('initial');

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWarning(true);
      setPhase('warning');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (phase === 'countdown' && countdown === 0) {
      setPhase('finale');
      setShowPopup(true);
    }
  }, [countdown, phase]);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 200);
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  const handleScreenClick = (e: React.MouseEvent) => {
    if (phase === 'initial' || phase === 'warning') {
      setCrackPosition({ x: e.clientX, y: e.clientY });
      setPhase('countdown');
      setCursorTrick(true);
    }
  };

  const handleDontClick = () => {
    setShowPopup(false);
    setTimeout(() => {
      alert("😈 Too late! Your friends have been notified!");
      setTimeout(() => {
        alert("Just kidding! 😂 You've been pranked!");
      }, 1000);
    }, 500);
  };

  return (
    <>
      <Head>
        <title>SYSTEM ERROR</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div
        className={`min-h-screen bg-black text-white overflow-hidden ${cursorTrick ? 'cursor-none' : 'cursor-pointer'}`}
        onClick={handleScreenClick}
      >
        {/* Glitch Effect Overlay */}
        {glitching && (
          <div className="fixed inset-0 bg-red-500 opacity-20 z-50 pointer-events-none animate-pulse" />
        )}

        {/* Screen Crack Effect */}
        {crackPosition && (
          <div
            className="fixed pointer-events-none z-40"
            style={{
              left: crackPosition.x,
              top: crackPosition.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <svg width="800" height="800" className="opacity-90">
              <line x1="400" y1="400" x2="100" y2="100" stroke="white" strokeWidth="3" className="animate-pulse" />
              <line x1="400" y1="400" x2="700" y2="150" stroke="white" strokeWidth="2" className="animate-pulse" />
              <line x1="400" y1="400" x2="200" y2="600" stroke="white" strokeWidth="2" className="animate-pulse" />
              <line x1="400" y1="400" x2="650" y2="700" stroke="white" strokeWidth="3" className="animate-pulse" />
              <line x1="400" y1="400" x2="50" y2="400" stroke="white" strokeWidth="2" className="animate-pulse" />
              <line x1="400" y1="400" x2="750" y2="450" stroke="white" strokeWidth="2" className="animate-pulse" />
            </svg>
          </div>
        )}

        {/* Fake Cursor */}
        {cursorTrick && (
          <div className="fixed w-6 h-6 bg-white pointer-events-none z-50 animate-ping" style={{ left: '50%', top: '50%' }} />
        )}

        {/* Main Content */}
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className={`max-w-2xl w-full ${glitching ? 'animate-shake' : ''}`}>
            {phase === 'initial' && (
              <div className="text-center space-y-8 animate-fade-in">
                <h1 className="text-6xl font-bold mb-4 animate-pulse">
                  Welcome! 👋
                </h1>
                <p className="text-2xl text-gray-300">
                  Click anywhere to continue...
                </p>
              </div>
            )}

            {showWarning && phase === 'warning' && (
              <div className="bg-red-600 border-4 border-red-800 p-8 rounded-lg shadow-2xl animate-bounce-slow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-6xl">⚠️</div>
                  <h1 className="text-4xl font-bold">CRITICAL SYSTEM ERROR</h1>
                </div>
                <div className="space-y-4 text-lg">
                  <p>⚠️ WARNING: Unauthorized access detected!</p>
                  <p>🔒 Security breach in progress...</p>
                  <p>📡 Tracking your IP address...</p>
                  <p className="text-yellow-300 font-bold animate-pulse">
                    Click anywhere to attempt recovery...
                  </p>
                </div>
              </div>
            )}

            {phase === 'countdown' && (
              <div className="bg-gray-900 border-4 border-red-600 p-8 rounded-lg shadow-2xl">
                <div className="text-center space-y-6">
                  <div className="text-8xl font-bold text-red-500 animate-pulse">
                    {countdown}
                  </div>
                  <h2 className="text-3xl font-bold text-red-400">
                    SYSTEM MELTDOWN INITIATED
                  </h2>
                  <div className="space-y-2 text-left text-lg">
                    <p className="animate-pulse">⚡ Deleting system files...</p>
                    <p className="animate-pulse delay-100">📁 Formatting hard drive...</p>
                    <p className="animate-pulse delay-200">🔥 Overheating CPU...</p>
                    <p className="animate-pulse delay-300">💾 Corrupting memory...</p>
                    <p className="animate-pulse delay-500">📧 Sending embarrassing emails to contacts...</p>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-red-600 h-4 transition-all duration-1000"
                      style={{ width: `${((10 - countdown) / 10) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {phase === 'finale' && showPopup && (
              <div className="bg-black border-4 border-green-500 p-8 rounded-lg shadow-2xl animate-bounce">
                <div className="text-center space-y-6">
                  <div className="text-6xl">😂</div>
                  <h1 className="text-4xl font-bold text-green-400">
                    GOTCHA!
                  </h1>
                  <p className="text-2xl">
                    You&apos;ve been pranked! 🎉
                  </p>
                  <p className="text-xl text-gray-300">
                    Your computer is totally fine!
                  </p>
                  <p className="text-lg text-gray-400">
                    (But your face was probably priceless 😄)
                  </p>
                  <button
                    onClick={handleDontClick}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all transform hover:scale-105"
                  >
                    Click here to recover
                  </button>
                  <p className="text-sm text-gray-500 italic">
                    Share this with your friends! 😈
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scanlines Effect */}
        <div className="fixed inset-0 pointer-events-none z-30 opacity-10">
          <div className="w-full h-full bg-gradient-to-b from-transparent via-white to-transparent animate-scan" />
        </div>

        <style jsx>{`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
            20%, 40%, 60%, 80% { transform: translateX(10px); }
          }

          @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }

          @keyframes fade-in {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
          }

          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          .animate-shake {
            animation: shake 0.5s infinite;
          }

          .animate-scan {
            animation: scan 8s linear infinite;
          }

          .animate-fade-in {
            animation: fade-in 1s ease-out;
          }

          .animate-bounce-slow {
            animation: bounce-slow 2s ease-in-out infinite;
          }

          .delay-100 {
            animation-delay: 0.1s;
          }

          .delay-200 {
            animation-delay: 0.2s;
          }

          .delay-300 {
            animation-delay: 0.3s;
          }

          .delay-500 {
            animation-delay: 0.5s;
          }
        `}</style>
      </div>
    </>
  );
}
