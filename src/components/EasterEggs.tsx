import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './EasterEggs.css';

const ACHIEVEMENTS = [
  { id: 'tree', label: 'Тайна ёлки', hint: 'Нажми на звезду на ёлке' },
  { id: 'flake', label: 'Снежинка-невидимка', hint: 'Найди кликабельную снежинку в углу' },
  { id: 'konami', label: 'Код Санты', hint: 'Введи ↑↑↓↓←→←→BA' },
  { id: 'globe', label: 'Повелитель снега', hint: 'Встряхни снежный шар 3 раза' },
];

export default function EasterEggs() {
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [burst, setBurst] = useState(0);
  const [party, setParty] = useState(false);
  const [konami, setKonami] = useState<string[]>([]);
  const [shakeCount, setShakeCount] = useState(0);

  const unlock = useCallback((id: string) => {
    setUnlocked((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      setBurst((b) => b + 1);
      return next;
    });
  }, []);

  // Ёлка + снежинка
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.classList.contains('tree__star') || el.textContent === '★') {
        unlock('tree');
      }
      if (el.classList.contains('easter-flake')) {
        unlock('flake');
      }
    };
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, [unlock]);

    // Konami
  useEffect(() => {
    const seq = [
      'arrowup', 'arrowup', 'arrowdown', 'arrowdown',
      'arrowleft', 'arrowright', 'arrowleft', 'arrowright',
      'b', 'a',
    ];
    const handler = (e: KeyboardEvent) => {
      let key = e.key.toLowerCase();
      
      // Поддержка русской раскладки
      if (key === 'и') key = 'b';
      if (key === 'ф') key = 'a';

      // Чтобы стрелки не скроллили страницу во время ввода
      if (key.startsWith('arrow')) {
        e.preventDefault();
      }

      setKonami((prev) => {
        const next = [...prev, key].slice(-10);
        if (next.join(',') === seq.join(',')) unlock('konami');
        return next;
      });
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [unlock]);

  // Снежный шар
  useEffect(() => {
    const handler = () => {
      setShakeCount((c) => {
        const next = c + 1;
        if (next >= 3) unlock('globe');
        return next;
      });
    };
    window.addEventListener('globe-shake', handler as EventListener);
    return () => window.removeEventListener('globe-shake', handler as EventListener);
  }, [unlock]);

  // Праздник при всех достижениях
  useEffect(() => {
    if (unlocked.size === ACHIEVEMENTS.length && !party) {
      setParty(true);
      const t = setTimeout(() => setParty(false), 6000);
      return () => clearTimeout(t);
    }
  }, [unlocked, party]);

  return (
    <>
      <button
        className="easter-flake"
        onClick={() => unlock('flake')}
        aria-label="Секретная снежинка"
        title="?"
      >
        ❄
      </button>

      <AnimatePresence>
        {burst > 0 && (
          <motion.div
            key={burst}
            className="easter-toast"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            onAnimationComplete={() => {
              setTimeout(() => setBurst(0), 2000);
            }}
          >
            🎁 Секрет открыт! ({unlocked.size}/{ACHIEVEMENTS.length})
          </motion.div>
        )}
      </AnimatePresence>

      {party && (
        <div className="party-overlay" aria-hidden="true">
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="party-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 1.5}s`,
                background: ['#d4af37', '#c8102e', '#fdf6e3', '#e8c766'][i % 4],
              }}
            />
          ))}
          <div className="party-message">🎉 Поздравляем! Все секреты открыты! 🎉</div>
        </div>
      )}

      <div className="easter-panel card">
        <h3 className="easter-panel__title">Секреты и пасхалки</h3>
        <p className="easter-panel__hint">
          Найдено: {unlocked.size} / {ACHIEVEMENTS.length}
        </p>
        <ul className="easter-list">
          {ACHIEVEMENTS.map((a) => {
            const done = unlocked.has(a.id);
            return (
              <li key={a.id} className={done ? 'is-done' : ''}>
                <span className="easter-list__mark">{done ? '🏆' : '🔒'}</span>
                <div>
                  <div className="easter-list__label">{a.label}</div>
                  <div className="easter-list__hint">{done ? 'Открыто!' : a.hint}</div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}