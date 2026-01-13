import { Component } from 'react';
import WorldClock from '../WorldClock';
import { Clock } from '../../interfaces/Clock';
import EmptyState from './EmptyState';

interface WorldClockListProps {
  clocks: Clock[];
  onRemoveClock: (id: string) => void;
}

class WorldClockList extends Component<WorldClockListProps> {
  render() {
    const { clocks, onRemoveClock } = this.props;

    if (clocks.length === 0) {
      return <EmptyState />;
    }

    return (
      <div className="clocks-grid">
        {clocks.map((clock) => (
          <WorldClock key={clock.id} clock={clock} onRemove={onRemoveClock} />
        ))}
      </div>
    );
  }
}

export default WorldClockList;