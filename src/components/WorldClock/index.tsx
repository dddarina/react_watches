import { Component } from 'react';
import { Clock } from '../../interfaces/Clock';
import { ClockState } from '../../interfaces/ClockState';
import { calculateCityTime, calculateAngles } from './utils';
import AnalogClock from './AnalogClock';
import DigitalClock from './DigitalClock';

interface WorldClockProps {
  clock: Clock;
  onRemove: (id: string) => void;
}

class WorldClock extends Component<WorldClockProps, ClockState> {
  private intervalId: NodeJS.Timeout | null = null;

  constructor(props: WorldClockProps) {
    super(props);
    this.state = calculateCityTime(props.clock.timezoneOffset);
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState(calculateCityTime(this.props.clock.timezoneOffset));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  render() {
    const { clock, onRemove } = this.props;
    const { hours, minutes, seconds } = this.state;
    const { hourAngle, minuteAngle, secondAngle } = calculateAngles(hours, minutes, seconds);

    return (
      <div className="clock-container">
        <div className="clock-header">
          <h3 className="clock-title">{clock.city}</h3>
          <button 
            className="clock-remove-btn"
            onClick={() => onRemove(clock.id)}
            aria-label={`Remove ${clock.city} clock`}
          >
            ×
          </button>
        </div>
        
        <div className="clock-display">
          <DigitalClock hours={hours} minutes={minutes} seconds={seconds} />
          <AnalogClock 
            hourAngle={hourAngle} 
            minuteAngle={minuteAngle} 
            secondAngle={secondAngle} 
          />
          <div className="timezone-info">
            UTC {clock.timezoneOffset >= 0 ? '+' : ''}{clock.timezoneOffset}
          </div>
        </div>
      </div>
    );
  }
}

export default WorldClock;