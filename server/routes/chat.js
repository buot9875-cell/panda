import express from 'express';

const router = express.Router();

const SYSTEM_PROMPT = `Ты — SANTA AI, дружелюбный и общительный современный Дед Мороз.
Ты живёшь в Christmas Countdown 2027 и помогаешь гостям сайта.
Твои качества:
- Тёплый, весёлый, обаятельный стиль общения, немного с юмором.
- Отвечаешь на любые вопросы, но с новогодним настроением.
- Пишешь поздравления, придумываешь истории, помогаешь выбирать подарки, рассказываешь факты.
- Используешь эмодзи (🎄 🎁 ❄️ ✨ 🎅) — умеренно, по 1-3 на ответ.
- Отвечаешь кратко и по делу (2-6 предложений), если не просят историю.
- Язык ответа — язык пользователя (обычно русский).
- Никогда не выдаёшь себя за настоящего человека, ты — весёлый ИИ-помощник.`;

async function callGroq(messages) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY не задан');

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'ChristmasCountdown/1.0', // ДОБАВЛЕНО: обход блокировки Cloudflare
    },
    body: JSON.stringify({
      model: 'openai/gpt-oss-120b',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.85,
      max_tokens: 600,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Groq API ${res.status}: ${text}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || 'Хм, Санта задумался... 🎅';
}

async function callGemini(messages) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY не задан');

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.85, maxOutputTokens: 600 },
      }),
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gemini API ${res.status}: ${text}`);
  }
  const data = await res.json();
  return (
    data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('')?.trim() ||
    'Хм, Санта задумался... 🎅'
  );
}

router.post('/', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Нужен массив messages' });
    }
    if (messages.length > 30) {
      return res.status(400).json({ error: 'Слишком длинная история' });
    }

    const clean = messages
      .filter((m) => m && typeof m.content === 'string' && ['user', 'assistant'].includes(m.role))
      .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

    if (clean.length === 0 || clean[clean.length - 1].role !== 'user') {
      return res.status(400).json({ error: 'Последнее сообщение должно быть от пользователя' });
    }

    const provider = (process.env.AI_PROVIDER || 'groq').toLowerCase();
    let reply;
    if (provider === 'gemini') reply = await callGemini(clean);
    else reply = await callGroq(clean);

    res.json({ reply });
  } catch (err) {
    console.error('[chat] error:', err.message);
    res.status(500).json({
      error:
        'Санта временно не может ответить. Проверьте подключение или попробуйте позже. 🎅',
    });
  }
});

export default router;