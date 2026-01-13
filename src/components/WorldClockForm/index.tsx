import { Component, ChangeEvent, FormEvent } from 'react';
import { Clock } from '../../interfaces/Clock';
import { validateForm, hasErrors } from './validation';
import { TIMEZONE_EXAMPLES, TIMEZONE_LIMITS } from './constants';

interface WorldClockFormProps {
  onAddClock: (clock: Omit<Clock, 'id'>) => void;
}

interface WorldClockFormState {
  city: string;
  timezoneOffset: string;
  errors: { city?: string; timezone?: string };
}

class WorldClockForm extends Component<WorldClockFormProps, WorldClockFormState> {
  constructor(props: WorldClockFormProps) {
    super(props);
    this.state = { city: '', timezoneOffset: '', errors: {} };
  }

  handleChange = (field: keyof WorldClockFormState) => 
    (e: ChangeEvent<HTMLInputElement>) => {
      this.setState({ [field]: e.target.value } as any);
    };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateForm(this.state);
    this.setState({ errors });

    if (!hasErrors(errors)) {
      this.props.onAddClock({
        city: this.state.city.trim(),
        timezoneOffset: parseFloat(this.state.timezoneOffset),
      });
      this.setState({ city: '', timezoneOffset: '', errors: {} });
    }
  };

  render() {
    const { city, timezoneOffset, errors } = this.state;

    return (
      <form className="clock-form" onSubmit={this.handleSubmit}>
        <div className="form-group">
          <label htmlFor="city">Название города</label>
          <input
            type="text"
            id="city"
            value={city}
            onChange={this.handleChange('city')}
            placeholder="Например: Нью-Йорк, Токио"
            className={errors.city ? 'error' : ''}
          />
          {errors.city && <span className="error-message">{errors.city}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="timezone">Часовой пояс (UTC)</label>
          <div className="timezone-input">
            <input
              type="number"
              id="timezone"
              value={timezoneOffset}
              onChange={this.handleChange('timezoneOffset')}
              placeholder="Например: -5, 9.5"
              min={TIMEZONE_LIMITS.MIN}
              max={TIMEZONE_LIMITS.MAX}
              step={TIMEZONE_LIMITS.STEP}
              className={errors.timezone ? 'error' : ''}
            />
            <span className="timezone-hint">часов</span>
          </div>
          {errors.timezone && <span className="error-message">{errors.timezone}</span>}
          <div className="timezone-examples">
            Примеры: {TIMEZONE_EXAMPLES.join(', ')}
          </div>
        </div>

        <button type="submit" className="add-button">
          Добавить часы
        </button>
      </form>
    );
  }
}

export default WorldClockForm;