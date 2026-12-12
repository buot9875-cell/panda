import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Traditions.css';

const COUNTRIES = [
  {
    id: 'ru',
    name: 'Россия',
    emoji: '🇷🇺',
    fact: 'В России Новый год встречают с оливье, мандаринами и боем курантов. Под бой курантов загадывают желание — а пока часы бьют, надо успеть загадать и выпить шампанское!',
  },
  {
    id: 'de',
    name: 'Германия',
    emoji: '🇩🇪',
    fact: 'В Германии существует традиция «Bleigießen» — гадание на расплавленном свинце. По форме застывшей фигурки предсказывают будущее на следующий год.',
  },
  {
    id: 'jp',
    name: 'Япония',
    emoji: '🇯🇵',
    fact: 'В Японии в Новый год 108 ударов колокола в буддийских храмах — по числу человеческих грехов. А ещё японцы запускают воздушных змеев и едят длинную лапшу тоси-коси для долголетия.',
  },
  {
    id: 'it',
    name: 'Италия',
    emoji: '🇮🇹',
    fact: 'В Италии в новогоднюю ночь принято надевать что-то красное — это приносит удачу. А ещё на Сицилии готовят «Sette pesci» — блюдо из семи видов рыбы.',
  },
  {
    id: 'br',
    name: 'Бразилия',
    emoji: '🇧🇷',
    fact: 'В Бразилии все одеваются в белое и прыгают через семь волн на пляже, загадывая по желанию на каждую. А ещё дарят друг другу белые цветы и бросают их в океан в благодарность богине моря Иеманже.',
  },
  {
    id: 'es',
    name: 'Испания',
    emoji: '🇪🇸',
    fact: 'В Испании под бой курантов съедают 12 виноградин — по одной на каждый удар. Считается, что если успеть за все 12, год будет удачным. Непросто, но испанцы тренируются!',
  },
];

export default function Traditions() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="section" id="traditions">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Новогодние традиции мира
      </motion.h2>
      <p className="section-subtitle">Откройте карточку, чтобы узнать интересный факт</p>

      <div className="traditions">
        {COUNTRIES.map((c, i) => {
          const open = openId === c.id;
          return (
            <motion.div
              key={c.id}
              className={`trad-card ${open ? 'is-open' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => setOpenId(open ? null : c.id)}
              layout
            >
              <div className="trad-card__head">
                <span className="trad-card__emoji">{c.emoji}</span>
                <span className="trad-card__name">{c.name}</span>
                <span className="trad-card__chevron">{open ? '▴' : '▾'}</span>
              </div>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="trad-card__body"
                  >
                    <p>{c.fact}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}