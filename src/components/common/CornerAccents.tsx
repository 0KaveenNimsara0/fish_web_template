import React from 'react';

interface CornerAccentsProps {
  className?: string;
  size?: number; // size in pixels
  color?: string; // CSS color string or Tailwind color
  variant?: 'corners' | 'crosshairs';
}

export const CornerAccents: React.FC<CornerAccentsProps> = ({
  className = '',
  size = 12,
  color = 'rgba(100, 216, 229, 0.45)',
  variant = 'corners'
}) => {
  if (variant === 'crosshairs') {
    return (
      <div className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden="true">
        {/* Top-left */}
        <div className="absolute top-2 left-2 flex items-center justify-center font-mono text-[9px] text-cyan-400/60 select-none">
          +
        </div>
        {/* Top-right */}
        <div className="absolute top-2 right-2 flex items-center justify-center font-mono text-[9px] text-cyan-400/60 select-none">
          +
        </div>
        {/* Bottom-left */}
        <div className="absolute bottom-2 left-2 flex items-center justify-center font-mono text-[9px] text-cyan-400/60 select-none">
          +
        </div>
        {/* Bottom-right */}
        <div className="absolute bottom-2 right-2 flex items-center justify-center font-mono text-[9px] text-cyan-400/60 select-none">
          +
        </div>
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden="true">
      {/* Top Left */}
      <div
        className="absolute top-0 left-0 border-t border-l"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderColor: color,
        }}
      />
      {/* Top Right */}
      <div
        className="absolute top-0 right-0 border-t border-r"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderColor: color,
        }}
      />
      {/* Bottom Left */}
      <div
        className="absolute bottom-0 left-0 border-b border-l"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderColor: color,
        }}
      />
      {/* Bottom Right */}
      <div
        className="absolute bottom-0 right-0 border-b border-r"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderColor: color,
        }}
      />
    </div>
  );
};
