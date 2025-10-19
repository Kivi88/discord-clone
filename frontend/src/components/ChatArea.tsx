import { useState, useEffect, useRef } from 'react';
import { Hash, Send, Paperclip, Smile } from 'lucide-react';
import { socketService } from '../services/socketService';
import { Message } from '../types';
import MessageItem from './MessageItem';

interface ChatAreaProps {
  channelId: string;
}

export default function ChatArea({ channelId }: ChatAreaProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleNewMessage = (message: Message) => {
      setMessages((prev) => [...prev, message]);
    };

    socketService.on('message:new', handleNewMessage);
    return () => socketService.off('message:new', handleNewMessage);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    socketService.sendMessage(channelId, inputValue.trim());
    setInputValue('');
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="h-12 px-4 flex items-center gap-2 border-b border-dark-border bg-dark-surface">
        <Hash className="w-5 h-5 text-text-secondary" />
        <h3 className="font-semibold text-text-primary">genel</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex items-center gap-2 bg-dark-surface rounded-lg px-4 py-3 border border-dark-border">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Mesaj gönder..."
            className="flex-1 bg-transparent text-text-primary placeholder-text-secondary outline-none"
          />
          <button type="button" className="text-text-secondary hover:text-text-primary">
            <Paperclip className="w-5 h-5" />
          </button>
          <button type="button" className="text-text-secondary hover:text-text-primary">
            <Smile className="w-5 h-5" />
          </button>
          <button type="submit" className="text-accent-teal hover:text-accent-purple">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
