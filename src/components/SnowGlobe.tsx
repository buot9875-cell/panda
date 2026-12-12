import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './SnowGlobe.css';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export default function SnowGlobe() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [rotation, setRotation] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const [shakes, setShakes] = useState(0);

  function shake(isAuto = false) {
    setParticles(
      Array.from({ length: 40 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 1.5,
        duration: 2.5 + Math.random() * 2.5,
      }))
    );
    
    if (!isAuto) {
      setShakes((s) => s + 1);
      window.dispatchEvent(new CustomEvent('globe-shake'));
    }
  }

  useEffect(() => {
    shake(true); // Автоматическое встряхивание при загрузке (не считается)
  }, []);


  function onPointerDown(e: React.PointerEvent) {
    dragging.current = true;
    lastX.current = e.clientX;
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragging.current) return;
    const delta = e.clientX - lastX.current;
    setRotation((r) => r + delta * 0.5);
    lastX.current = e.clientX;
  }
  function onPointerUp() {
    dragging.current = false;
  }

  return (
    <section className="section" id="snowglobe">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Интерактивный снежный шар
      </motion.h2>
      <p className="section-subtitle">Потяните, чтобы вращать · Встряхните, чтобы пошёл снег</p>

      <div className="globe-wrap">
        <div
          className="globe"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          style={{ transform: `rotateY(${rotation}deg)` }}
        >
          <div className="globe__base" />
          <div className="globe__glass">
            <div className="globe__scene">
              <div className="globe__tree">🎄</div>
              <div className="globe__ground" />
              {particles.map((p) => (
                <span
                  key={p.id}
                  className="globe__flake"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: p.size,
                    height: p.size,
                    animationDelay: `${p.delay}s`,
                    animationDuration: `${p.duration}s`,
                  }}
                />
              ))}
            </div>
            <div className="globe__shine" />
          </div>
        </div>

        <button className="btn" onClick={() => shake(false)}>
          ❄️ Встряхнуть ({shakes})
        </button>
      </div>
    </section>
  );
}