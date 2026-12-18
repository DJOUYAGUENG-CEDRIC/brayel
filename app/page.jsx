'use client';

import { useState, useRef, useEffect } from 'react';
import Header from '@/components/Header';
import ChatBubble from '@/components/ChatBubble';
import AudioMessage from '@/components/AudioMessage';
import PlatformsCard from '@/components/PlatformsCard';
import ChatInput from '@/components/ChatInput';
import { ASSISTANT_NAME, WELCOME_MESSAGE, AUDIO_URL, PLATFORM_REGISTRATION_DETAILS } from '@/lib/config';
import { sendMessage } from '@/services/chatApi';

const QUICK_QUESTIONS = [
  'Comment avoir les coupons grosse cote ?',
  "Comment s’inscrire ?",
];

function getSessionId() {
  const key = 'brayel_session_id';
  let id = sessionStorage.getItem(key);
  if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(key, id); }
  return id;
}

export default function Page() {
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([
    { role: 'assistant', content: WELCOME_MESSAGE },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const sendingRef = useRef(false);
  const bottomRef = useRef(null);
  const sessionIdRef = useRef(null);

  useEffect(() => {
    sessionIdRef.current = getSessionId();
    setDarkMode(localStorage.getItem('brayel_theme') === 'dark');
  }, []);

  useEffect(() => {
    if (messages.length) bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  const handleSend = async (text) => {
    if (sendingRef.current) return;
    sendingRef.current = true;
    const currentHistory = history;
    const messageId = crypto.randomUUID();
    setMessages((prev) => [...prev, { id: `${messageId}-user`, sender: 'user', text }]);
    setIsLoading(true);
    try {
      const reply = await sendMessage(text, currentHistory.slice(-20), sessionIdRef.current);
      setMessages((prev) => [...prev, { id: `${messageId}-assistant`, sender: 'assistant', text: reply }]);
      setHistory((prev) => [
        ...prev,
        { role: 'user', content: text },
        { role: 'assistant', content: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: `${messageId}-assistant`, sender: 'assistant', text: `La réponse n’a pas pu être chargée. Réessaie dans un instant.\n\n${PLATFORM_REGISTRATION_DETAILS}` },
      ]);
    } finally {
      sendingRef.current = false;
      setIsLoading(false);
    }
  };

  return (
    <div className="brayel-chat" data-theme={darkMode ? 'dark' : 'light'}>
      <Header darkMode={darkMode} onToggleTheme={() => {
        localStorage.setItem('brayel_theme', darkMode ? 'light' : 'dark');
        setDarkMode(!darkMode);
      }} />

      <main className="brayel-thread">
        <ChatBubble sender="assistant" text={WELCOME_MESSAGE} />
        <AudioMessage src={AUDIO_URL} />
        <div className="brayel-questions" aria-label="Questions rapides" role="group">
          {QUICK_QUESTIONS.map((question) => (
            <button type="button" key={question} onClick={() => handleSend(question)} disabled={isLoading}>
              {question}
            </button>
          ))}
        </div>

        {messages.map((msg) => (
          <ChatBubble key={msg.id} sender={msg.sender} text={msg.text} />
        ))}

        {isLoading && (
          <ChatBubble sender="assistant">
            <span className="brayel-typing" role="status" aria-label={`${ASSISTANT_NAME} écrit`}>
              <span /><span /><span />
            </span>
          </ChatBubble>
        )}

        <div ref={bottomRef} />
      </main>

      <footer className="brayel-footer">
        <PlatformsCard />
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </footer>
    </div>
  );
}
