import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOffline } from '../../contexts/OfflineContext';
import { addPendingSync } from '../../utils/db';
import { registerBackgroundSync } from '../../utils/pwa';
import styles from './Chat.module.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: number;
  pending?: boolean;
}

const initialMessages: Message[] = [
  {
    id: '1',
    text: 'Hello! I\'m your learning assistant. How can I help you today?',
    sender: 'assistant',
    timestamp: Date.now() - 60000
  }
];

export default function Chat() {
  const { online } = useOffline();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user',
      timestamp: Date.now(),
      pending: !online
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    inputRef.current?.focus();

    // Queue for background sync if offline
    if (!online) {
      await addPendingSync({
        type: 'chat',
        data: userMessage
      });
      await registerBackgroundSync('sync-messages');
    }

    // Simulate assistant response
    setIsTyping(true);
    setTimeout(() => {
      const responses = [
        'That\'s a great question! Let me help you with that.',
        'I understand what you\'re asking. Here\'s what I recommend...',
        'Based on your progress, you might want to check out Module 3.',
        'Would you like me to explain that concept in more detail?',
        'You\'re doing great! Keep up the excellent work!'
      ];

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'assistant',
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const quickReplies = [
    'Help with modules',
    'My progress',
    'Next assessment',
    'Explain concept'
  ];

  return (
    <div className={styles.chat}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text`}>CHAT</h1>
        {!online && (
          <span className={styles.offlineNote}>Messages will sync when online</span>
        )}
      </div>

      <div className={styles.messages}>
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              className={`${styles.message} ${styles[message.sender]}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className={styles.messageContent}>
                <p className={styles.messageText}>{message.text}</p>
                <span className={styles.messageTime}>
                  {formatTime(message.timestamp)}
                  {message.pending && ' • Pending'}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            className={`${styles.message} ${styles.assistant}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className={styles.typing}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className={styles.quickReplies}>
        {quickReplies.map((reply) => (
          <button
            key={reply}
            className={styles.quickReply}
            onClick={() => {
              setInput(reply);
              inputRef.current?.focus();
            }}
          >
            {reply}
          </button>
        ))}
      </div>

      <div className={styles.inputArea}>
        <textarea
          ref={inputRef}
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          rows={1}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!input.trim()}
          aria-label="Send message"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
