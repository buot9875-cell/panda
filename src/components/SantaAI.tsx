import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendChat, ChatMessage } from '../utils/api';
import './SantaAI.css';

const WELCOME: ChatMessage = {
  role: 'assistant',
  content:
    'Здравствуй, дорогой гость! 🎅 Я — SANTA AI, твой новогодний помощник. Могу придумать поздравление, рассказать историю, помочь с подарком или просто поболтать о празднике. Чем займёмся?',
};

export default function SantaAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next = [...messages, { role: 'user', content: text } as ChatMessage];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const reply = await sendChat(next);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Ошибка соединения 🎅';
      setMessages((prev) => [...prev, { role: 'assistant', content: `⚠️ ${msg}` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <motion.button
        className="santa-fab"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? 'Закрыть чат Санты' : 'Открыть чат Санты'}
      >
        {open ? '✕' : '🎅'}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="santa-panel"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="santa-panel__header">
              <span className="santa-panel__avatar">🎅</span>
              <div>
                <div className="santa-panel__name">SANTA AI</div>
                <div className="santa-panel__status">онлайн · всегда рад помочь</div>
              </div>
            </div>

            <div className="santa-panel__messages" ref={listRef}>
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`santa-msg santa-msg--${m.role === 'user' ? 'user' : 'bot'}`}
                >
                  {m.content}
                </div>
              ))}
              {loading && (
                <div className="santa-msg santa-msg--bot santa-typing">
                  <span /><span /><span />
                </div>
              )}
            </div>

            <form className="santa-panel__form" onSubmit={onSubmit}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Спросите Санту..."
                maxLength={2000}
                disabled={loading}
                aria-label="Сообщение для Санты"
              />
              <button type="submit" disabled={loading || !input.trim()} aria-label="Отправить">
                ➤
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}