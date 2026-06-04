import type { Message } from '../types';
import { relativeTime } from '../utils/date';

export default function MessageCard({
  message,
  isLast,
}: {
  message: Message;
  isLast: boolean;
}) {
  return (
    <div
      className={`relative cursor-pointer p-4 transition-colors hover:bg-background ${
        !isLast ? 'border-b border-border' : ''
      } ${!message.read ? 'bg-primary/[0.03]' : ''}`}
    >
      {!message.read && (
        <span className="absolute left-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-primary" />
      )}
      <div className="flex items-baseline justify-between gap-2 pl-2">
        <p
          className={`truncate text-sm ${
            !message.read ? 'font-semibold text-foreground' : 'font-medium text-foreground'
          }`}
        >
          {message.from}
        </p>
        <span className="shrink-0 text-xs text-muted">{relativeTime(message.receivedAt)}</span>
      </div>
      <p
        className={`pl-2 text-xs ${
          !message.read ? 'font-medium text-foreground' : 'text-muted'
        }`}
      >
        {message.subject}
      </p>
      <p className="mt-1 line-clamp-1 pl-2 text-xs text-muted">{message.preview}</p>
    </div>
  );
}
