import React from 'react';

interface AnalogClockProps {
  hourAngle: number;
  minuteAngle: number;
  secondAngle: number;
}

const AnalogClock: React.FC<AnalogClockProps> = ({ hourAngle, minuteAngle, secondAngle }) => {
  return (
    <div className="analog-clock">
      <div className="clock-face">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="hour-mark" style={{ transform: `rotate(${i * 30}deg)` }}>
            <div className="hour-number" style={{ transform: `rotate(${-i * 30}deg)` }}>
              {i === 0 ? 12 : i}
            </div>
          </div>
        ))}
        
        <div className="hand hour-hand" style={{ transform: `rotate(${hourAngle}deg)` }} />
        <div className="hand minute-hand" style={{ transform: `rotate(${minuteAngle}deg)` }} />
        <div className="hand second-hand" style={{ transform: `rotate(${secondAngle}deg)` }} />
        <div className="center-dot" />
      </div>
    </div>
  );
};

export default AnalogClock;