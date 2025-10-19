import { Message } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

interface MessageItemProps {
  message: Message;
}

export default function MessageItem({ message }: MessageItemProps) {
  const getInitials = (username: string) => {
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <div className="flex gap-3 hover:bg-dark-hover px-4 py-2 -mx-4 smooth-transition group">
      <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-semibold flex-shrink-0">
        {message.author.avatarUrl ? (
          <img src={message.author.avatarUrl} alt={message.author.username} className="w-full h-full rounded-full" />
        ) : (
          getInitials(message.author.username)
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-text-primary">{message.author.username}</span>
          <span className="text-xs text-text-secondary">
            {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true, locale: tr })}
          </span>
        </div>
        <div className="text-text-primary break-words">{message.content}</div>
      </div>
    </div>
  );
}
