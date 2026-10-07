import React from 'react';

export const OceanBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Deepest base oceanic gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#010609] via-[#020d14] to-[#010609]" />

      {/* Radial ocean glow pools */}
      <div
        className="absolute top-[-10%] right-[10%] w-[800px] h-[800px] rounded-full blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, #0B5363 0%, rgba(100,216,229,0.15) 50%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[40%] left-[-15%] w-[700px] h-[700px] rounded-full blur-[160px] opacity-20"
        style={{
          background: 'radial-gradient(circle, #071C25 0%, rgba(11,83,99,0.3) 60%, transparent 80%)',
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[900px] h-[900px] rounded-full blur-[180px] opacity-15"
        style={{
          background: 'radial-gradient(circle, #06303B 0%, rgba(243,91,131,0.08) 50%, transparent 80%)',
        }}
      />

      {/* Atmospheric diagonal sunbeam light rays piercing the surface */}
      <svg
        className="absolute -top-24 left-1/4 w-[1200px] h-[1000px] opacity-25 mix-blend-screen pointer-events-none transform -rotate-12 animate-caustic"
        viewBox="0 0 1000 1000"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="rayGrad1" x1="0%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor="#64D8E5" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#0B5363" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#02090D" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rayGrad2" x1="10%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#F5FAFC" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#64D8E5" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#02090D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="200,0 350,0 750,1000 500,1000" fill="url(#rayGrad1)" />
        <polygon points="400,0 480,0 950,1000 800,1000" fill="url(#rayGrad2)" />
        <polygon points="100,0 160,0 400,1000 300,1000" fill="url(#rayGrad1)" opacity="0.6" />
      </svg>

      {/* Subtle organic underwater particles / micro-bubbles */}
      <div className="absolute inset-0">
        {[
          { left: '12%', delay: '0s', duration: '18s', size: '4px' },
          { left: '28%', delay: '4s', duration: '22s', size: '3px' },
          { left: '44%', delay: '9s', duration: '16s', size: '5px' },
          { left: '63%', delay: '2s', duration: '20s', size: '3px' },
          { left: '78%', delay: '7s', duration: '25s', size: '4px' },
          { left: '91%', delay: '12s', duration: '19s', size: '2px' },
        ].map((bubble, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-cyan-200/30 blur-[0.5px]"
            style={{
              left: bubble.left,
              bottom: '-20px',
              width: bubble.size,
              height: bubble.size,
              animation: `bubbleRise ${bubble.duration} infinite linear`,
              animationDelay: bubble.delay,
            }}
          />
        ))}
      </div>

      {/* Subtle edge vignette to draw focus into center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 140px rgba(1, 6, 9, 0.85)',
        }}
      />
    </div>
  );
};
