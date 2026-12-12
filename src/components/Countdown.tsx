import { useCountdown } from '../hooks/useCountdown';
import './Countdown.css';

const LABELS: Record<string, string> = {
  days: 'дней',
  hours: 'часов',
  minutes: 'минут',
  seconds: 'секунд',
};

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

export default function Countdown() {
  const t = useCountdown();

  if (t.finished) {
    return (
      <div className="countdown countdown--done">
        <h2>🎉 С Новым 2027 годом! 🎉</h2>
      </div>
    );
  }

  const items: [keyof typeof LABELS, number][] = [
    ['days', t.days],
    ['hours', t.hours],
    ['minutes', t.minutes],
    ['seconds', t.seconds],
  ];

  return (
    <div className="countdown" role="timer" aria-live="polite">
      {items.map(([key, value]) => (
        <div key={key} className="countdown__cell">
          <div className="countdown__value">{key === 'days' ? value : pad(value)}</div>
          <div className="countdown__label">{LABELS[key]}</div>
        </div>
      ))}
    </div>
  );
}