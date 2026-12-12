import { useCallback } from 'react';
import Snowfall from './components/Snowfall';
import Hero from './components/Hero';
import SantaAI from './components/SantaAI';
import GreetingGenerator from './components/GreetingGenerator';
import MusicRoom from './components/MusicRoom';
import SnowGlobe from './components/SnowGlobe';
import Traditions from './components/Traditions';
import EasterEggs from './components/EasterEggs';
import './App.css';

export default function App() {
  const handleExplore = useCallback(() => {
    document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="app">
      <Snowfall />
      <Hero onExplore={handleExplore} />

      <main className="app__main">
        <SantaAI />
        <GreetingGenerator />
        <MusicRoom />
        <SnowGlobe />
        <Traditions />
        <section className="section" id="easter">
          <EasterEggs />
        </section>
      </main>

      <footer className="app__footer">
        <p>🎄 Christmas Countdown 2027 · Сделано с любовью учеником Академии TOP</p>
        <p className="app__footer-sub">До Нового года — считаем каждую секунду ✨</p>
      </footer>
    </div>
  );
}