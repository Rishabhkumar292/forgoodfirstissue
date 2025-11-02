import Head from "next/head";
import React, { useState, useEffect } from "react";

export default function Surprise() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);
  const [shake, setShake] = useState(false);

  const colors = [
    "#FF0000", "#FF7F00", "#FFFF00", "#00FF00",
    "#0000FF", "#4B0082", "#9400D3", "#FF1493"
  ];

  const surpriseMessages = [
    "YOU'VE BEEN PRANKED! 🎉",
    "SURPRISE! 🎊",
    "GOTCHA! 😂",
    "YOU CLICKED IT! 🤣",
    "BOOM! 💥"
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSurprise(true);
      setShake(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showSurprise) {
      const colorInterval = setInterval(() => {
        setColorIndex((prev) => (prev + 1) % colors.length);
      }, 200);

      const shakeInterval = setInterval(() => {
        setShake((prev) => !prev);
      }, 500);

      return () => {
        clearInterval(colorInterval);
        clearInterval(shakeInterval);
      };
    }
  }, [showSurprise, colors.length]);

  const randomMessage = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];

  return (
    <>
      <Head>
        <title>SURPRISE! 🎉</title>
      </Head>

      <style jsx>{`
        .surprise-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(45deg, ${colors[colorIndex]}, ${colors[(colorIndex + 2) % colors.length]});
          transition: background 0.3s ease;
          overflow: hidden;
        }

        .surprise-text {
          font-size: 5rem;
          font-weight: bold;
          color: white;
          text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.5);
          animation: ${showSurprise ? 'bounce 0.5s infinite alternate, rotate 2s infinite linear' : 'none'};
          transform: ${shake ? 'translateX(10px)' : 'translateX(-10px)'};
          transition: transform 0.1s;
          text-align: center;
          padding: 0 20px;
        }

        .emoji-rain {
          position: absolute;
          top: -50px;
          font-size: 3rem;
          animation: fall 3s linear infinite;
        }

        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          animation: confetti-fall 3s linear infinite;
        }

        .message {
          font-size: 2rem;
          color: white;
          margin-top: 2rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
          animation: pulse 1s infinite;
        }

        .secondary-message {
          font-size: 1.5rem;
          color: white;
          margin-top: 1rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }

        @keyframes bounce {
          from { transform: translateY(0px) scale(1); }
          to { transform: translateY(-30px) scale(1.1); }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fall {
          to { transform: translateY(100vh) rotate(360deg); }
        }

        @keyframes confetti-fall {
          to {
            transform: translateY(100vh) translateX(100px) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @media (max-width: 768px) {
          .surprise-text {
            font-size: 3rem;
          }
          .message {
            font-size: 1.5rem;
          }
          .secondary-message {
            font-size: 1.2rem;
          }
        }
      `}</style>

      <div className="surprise-container">
        {showSurprise && (
          <>
            {/* Emoji rain */}
            {[...Array(20)].map((_, i) => (
              <div
                key={`emoji-${i}`}
                className="emoji-rain"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              >
                {['🎉', '🎊', '🎈', '🎁', '🌟', '✨', '💥', '🎆'][Math.floor(Math.random() * 8)]}
              </div>
            ))}

            {/* Confetti */}
            {[...Array(50)].map((_, i) => (
              <div
                key={`confetti-${i}`}
                className="confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                  background: colors[Math.floor(Math.random() * colors.length)]
                }}
              />
            ))}

            <div className="surprise-text">
              {randomMessage}
            </div>

            <div className="message">
              Your friend sent you here! 😄
            </div>

            <div className="secondary-message">
              Hope this made you smile! 😊
            </div>
          </>
        )}
      </div>
    </>
  );
}
