export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function sendChat(messages: ChatMessage[]): Promise<string> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });

  if (!res.ok) {
    let message = 'Не удалось связаться с Сантой. Попробуйте позже. 🎅';
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  const data = await res.json();
  return data.reply as string;
}