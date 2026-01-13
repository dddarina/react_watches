import React from 'react';
import { formatTime } from './utils';

interface DigitalClockProps {
  hours: number;
  minutes: number;
  seconds: number;
}

const DigitalClock: React.FC<DigitalClockProps> = ({ hours, minutes, seconds }) => {
  return (
    <div className="digital-clock">
      {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
    </div>
  );
};

export default DigitalClock;