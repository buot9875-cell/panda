import { motion } from 'framer-motion';
import Countdown from './Countdown';
import ChristmasTree from './ChristmasTree';
import './Hero.css';

interface Props {
  onExplore: () => void;
}

export default function Hero({ onExplore }: Props) {
  return (
    <section className="hero" id="top">
      <div className="hero__bg-glow" />
      <motion.p
        className="hero__eyebrow"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        ✦ Christmas Countdown 2027 ✦
      </motion.p>

      <motion.h1
        className="hero__title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
      >
        До Нового года <br />
        <span className="hero__title-accent">осталось совсем немного</span>
      </motion.h1>

      <motion.p
        className="hero__subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.35 }}
      >
        Волшебство уже в пути. Приготовьтесь встретить 2027 год вместе с нами.
      </motion.p>

      <motion.div
        className="hero__tree"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <ChristmasTree />
      </motion.div>

      <motion.div
        className="hero__countdown"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
      >
        <Countdown />
      </motion.div>

      <motion.button
        className="btn hero__cta"
        onClick={onExplore}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        Открыть волшебство ↓
      </motion.button>

      <motion.div
        className="hero__ornament hero__ornament--left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.9 }}
      />
      <motion.div
        className="hero__ornament hero__ornament--right"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
      />
    </section>
  );
}