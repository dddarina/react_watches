import { Component } from 'react';
import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';
import { Clock } from './interfaces/Clock';
import './App.css';

interface AppState {
  clocks: Clock[];
}

class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      clocks: [
        { id: '1', city: 'UTC', timezoneOffset: 0 },
        { id: '2', city: 'Нью-Йорк', timezoneOffset: -5 },
        { id: '3', city: 'Лондон', timezoneOffset: 0 },
        { id: '4', city: 'Токио', timezoneOffset: 9 },
        { id: '5', city: 'Москва', timezoneOffset: 3 },
      ],
    };
  }

  handleAddClock = (newClock: Omit<Clock, 'id'>) => {
    const clock: Clock = {
      ...newClock,
      id: Date.now().toString(),
    };
    this.setState((prevState) => ({
      clocks: [...prevState.clocks, clock],
    }));
  };

  handleRemoveClock = (id: string) => {
    this.setState((prevState) => ({
      clocks: prevState.clocks.filter((clock) => clock.id !== id),
    }));
  };

  render() {
    const { clocks } = this.state;

    return (
      <div className="app">
        <header className="app-header">
          <h1>Мировые часы</h1>
          <p className="app-subtitle">Отслеживайте время в разных часовых поясах</p>
        </header>

        <main className="app-main">
          <section className="form-section">
            <h2>Добавить новые часы</h2>
            <WorldClockForm onAddClock={this.handleAddClock} />
          </section>

          <section className="clocks-section">
            <div className="section-header">
              <h2>Ваши часы ({clocks.length})</h2>
              <div className="utc-time">
                Текущее UTC: {new Date().toISOString().split('T')[1].split('.')[0]}
              </div>
            </div>
            <WorldClockList
              clocks={clocks}
              onRemoveClock={this.handleRemoveClock}
            />
          </section>
        </main>

        <footer className="app-footer">
          <p>Мировые часы. Отслеживайте время в разных часовых поясах</p>
        </footer>
      </div>
    );
  }
}

export default App;