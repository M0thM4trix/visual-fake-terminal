import React, { useState, useEffect } from 'react';

const bootLines = [
    "ROBCO INDUSTRIES UNIFIED OPERATING SYSTEM",
    "COPYRIGHT 2075-2077 ROBCO INDUSTRIES",
    "-SERVER 6-",
    "Re-initializing...",
    " > CPU Integrity Check.......... OK",
    " > Memory Unit Check............ OK",
    " > Bio-Metrics Module........... OK",
    " > Network Interface............ OK",
    "Loading Kernel...",
    "Loading User Interface...",
    "Welcome, Administrator."
];

const BootSequence = ({ onComplete }) => {
    const [lines, setLines] = useState([]);
    const [currentLineIndex, setCurrentLineIndex] = useState(0);

    useEffect(() => {
        if (currentLineIndex < bootLines.length) {
            const timeout = setTimeout(() => {
                setLines(prev => [...prev, bootLines[currentLineIndex]]);
                setCurrentLineIndex(prev => prev + 1);
            }, Math.random() * 300 + 100); // Random delay between 100ms and 400ms

            return () => clearTimeout(timeout);
        } else {
            const finishTimeout = setTimeout(() => {
                onComplete();
            }, 1000);
            return () => clearTimeout(finishTimeout);
        }
    }, [currentLineIndex, onComplete]);

    return (
        <div className="boot-sequence">
            {lines.map((line, index) => (
                <div key={index} className="boot-line">{line}</div>
            ))}
            <div className="cursor-block"></div>

            <style>{`
        .boot-sequence {
          font-family: inherit;
          padding: 40px;
          font-size: 1.2rem;
          line-height: 1.5;
        }
        .boot-line {
          margin-bottom: 5px;
          white-space: pre-wrap;
        }
        .cursor-block {
          display: inline-block;
          width: 10px;
          height: 1.2rem;
          background-color: var(--term-green);
          animation: blink 1s step-end infinite;
          vertical-align: middle;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
        </div>
    );
};

export default BootSequence;
