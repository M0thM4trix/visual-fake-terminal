import React from 'react';

const TerminalMonitor = ({ children }) => {
  return (
    <div className="terminal-monitor">
      <div className="terminal-screen">
        <div className="crt-overlay"></div>
        <div className="content">
          {children}
        </div>
      </div>
      <style>{`
        .terminal-monitor {
          width: 100vw;
          height: 100vh;
          background: var(--term-bg);
          position: relative;
          overflow: hidden;
        }

        .terminal-screen {
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
          /* Optional: slight corner rounding for the screen tube effect, but much less than before */
          /* border-radius: 10px; */ 
        }

        .crt-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle, rgba(0,0,0,0) 60%, rgba(0,0,0,0.2) 100%);
          z-index: 50;
          pointer-events: none;
          /* Reduced vignette */
          box-shadow: inset 0 0 50px rgba(0,0,0,0.5); 
        }

        .content {
          position: relative;
          z-index: 10;
          height: 100%;
          width: 100%;
          overflow: hidden; /* Prevent page scrolling */
          padding: 20px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }
      `}</style>
    </div>
  );
};

export default TerminalMonitor;
