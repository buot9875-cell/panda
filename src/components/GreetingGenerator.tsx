import { useState } from 'react';
import { motion } from 'framer-motion';
import { sendChat } from '../utils/api';
import './GreetingGenerator.css';

const MOODS = [
  { id: 'warm', label: 'Тёплое и душевное' },
  { id: 'funny', label: 'Весёлое с юмором' },
  { id: 'poetic', label: 'Поэтичное' },
  { id: 'formal', label: 'Официальное' },
];

const RECIPIENTS = [
  { id: 'friend', label: 'Другу' },
  { id: 'family', label: 'Семье' },
  { id: 'colleague', label: 'Коллеге' },
  { id: 'beloved', label: 'Любимому человеку' },
];

export default function GreetingGenerator() {
  const [name, setName] = useState('');
  const [recipient, setRecipient] = useState('friend');
  const [mood, setMood] = useState('warm');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  async function generate() {
    setLoading(true);
    setError('');
    setCopied(false);
    try {
      const moodLabel = MOODS.find((m) => m.id === mood)?.label ?? mood;
      const recLabel = RECIPIENTS.find((r) => r.id === recipient)?.label ?? recipient;
      const prompt = `Напиши оригинальное новогоднее поздравление с 2027 годом.
Получатель: ${recLabel}${name ? `, по имени ${name}` : ''}.
Настроение: ${moodLabel}.
Требования: 3-5 предложений, искренне, без клише вроде "счастья, здоровья, успехов".
Только текст поздравления, без пояснений.`;
      const reply = await sendChat([{ role: 'user', content: prompt }]);
      setText(reply);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка генерации');
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('Не удалось скопировать текст');
    }
  }

  return (
    <section className="section" id="generator">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Генератор поздравлений
      </motion.h2>
      <p className="section-subtitle">Создайте уникальное поздравление за секунды</p>

      <div className="card gen">
        <div className="gen__row">
          <label className="gen__field">
            <span>Имя получателя</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Анна"
              maxLength={40}
            />
          </label>

          <label className="gen__field">
            <span>Кому</span>
            <select value={recipient} onChange={(e) => setRecipient(e.target.value)}>
              {RECIPIENTS.map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          </label>

          <label className="gen__field">
            <span>Настроение</span>
            <select value={mood} onChange={(e) => setMood(e.target.value)}>
              {MOODS.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
          </label>
        </div>

        <button className="btn gen__btn" onClick={generate} disabled={loading}>
          {loading ? 'Санта пишет...' : '✨ Создать поздравление'}
        </button>

        {error && <p className="gen__error">⚠️ {error}</p>}

        {text && (
          <div className="gen__result">
            <p>{text}</p>
            <button className="btn btn-ghost" onClick={copy}>
              {copied ? '✓ Скопировано' : '📋 Копировать'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}