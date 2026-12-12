import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../hooks/useAudio';
import './MusicRoom.css';

const TRACKS = [
  {
    id: 'jingle',
    name: 'Jingle Bells',
    desc: 'Классика праздника',
    src: '/audio/jingle.mp3', // Изменено на локальный путь
  },
  {
    id: 'silent',
    name: 'Silent Night',
    desc: 'Тихая волшебная ночь',
    src: '/audio/silent.mp3', // Изменено на локальный путь
  },
  {
    id: 'fireplace',
    name: 'Камин',
    desc: 'Треск поленьев',
    src: '/audio/fireplace.mp3', // Изменено на локальный путь
  },
  {
    id: 'blizzard',
    name: 'Метель',
    desc: 'Ветер за окном',
    src: '/audio/blizzard.mp3', // Изменено на локальный путь
  },
];

export default function MusicRoom() {
  const [trackId, setTrackId] = useState(TRACKS[0].id);
  const current = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
  const { playing, volume, toggle, pause, setVolume } = useAudio(current.src);

  function choose(id: string) {
    pause();
    setTrackId(id);
  }

  function muteAll() {
    pause();
    setVolume(0);
  }

  return (
    <section className="section" id="music">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Музыкальная комната
      </motion.h2>
      <p className="section-subtitle">Атмосфера уюта и волшебства</p>

      <div className="card music">
        <div className="music__now">
          <div className="music__vinyl" data-playing={playing}>
            <div className="music__vinyl-inner" />
          </div>
          <div>
            <div className="music__track-name">{current.name}</div>
            <div className="music__track-desc">{current.desc}</div>
          </div>
        </div>

        <div className="music__controls">
          <button className="btn" onClick={toggle}>
            {playing ? '⏸ Пауза' : '▶ Играть'}
          </button>
          <button className="btn btn-ghost" onClick={muteAll}>
            🔇 Отключить звук
          </button>
        </div>

        <label className="music__volume">
          <span>Громкость</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </label>

        <div className="music__list">
          {TRACKS.map((t) => (
            <button
              key={t.id}
              className={`music__item ${t.id === trackId ? 'is-active' : ''}`}
              onClick={() => choose(t.id)}
            >
              <span className="music__item-name">{t.name}</span>
              <span className="music__item-desc">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}