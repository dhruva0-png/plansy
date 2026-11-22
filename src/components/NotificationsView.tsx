import React from 'react';
import { Bell, CheckCheck, ChevronRight } from 'lucide-react';
import type { NotificationItem } from '../types/plansy';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenNotification: (notification: NotificationItem) => void;
}

const ACCENT_BG: Record<NotificationItem['accent'], string> = {
  pink: 'bg-[#FF4F87] text-white',
  marigold: 'bg-[#FFB52E] text-[#49344F]',
  mint: 'bg-[#4CC9B0] text-[#49344F]',
};

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAllRead,
  onOpenNotification,
}) => {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <section className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#49344F] tracking-tight">
            Notifications
          </h1>
          <p className="text-sm sm:text-base text-[#49344F]/75 mt-1">
            Spot updates, meetup reminders, and plan buzz.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white border-2 border-[#49344F] text-xs font-bold text-[#49344F] hover:bg-[#FFF1D6] flex items-center gap-1.5 whitespace-nowrap shrink-0 retro-shadow-sm"
          >
            <CheckCheck className="w-4 h-4" aria-hidden="true" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {notifications.length > 0 ? (
        <div className="bg-white rounded-3xl border-2 border-[#49344F]/15 retro-card-shadow overflow-hidden divide-y divide-[#49344F]/10">
          {notifications.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenNotification(item)}
              className={`w-full text-left p-4 sm:p-5 flex items-start gap-3.5 transition-colors hover:bg-[#FFF9EE] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF4F87] ${
                item.unread ? 'bg-[#FFFDF6]' : 'bg-white'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-2xl border-2 border-[#49344F] shrink-0 flex items-center justify-center ${ACCENT_BG[item.accent]}`}
              >
                <Bell className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base text-[#49344F] truncate">
                    {item.title}
                  </span>
                  <span className="text-xs font-semibold text-[#49344F]/55 whitespace-nowrap shrink-0 tabular-nums">
                    {item.timeAgo}
                  </span>
                </div>
                <p className="text-sm text-[#49344F]/75 mt-0.5 leading-snug">{item.message}</p>
                {item.unread && (
                  <span className="inline-block mt-1.5 text-[11px] font-bold text-[#C22358]">
                    Unread update
                  </span>
                )}
              </div>

              <ChevronRight className="w-4 h-4 text-[#49344F]/40 shrink-0 self-center" aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border-2 border-[#49344F]/15 retro-card-shadow p-10 text-center">
          <p className="font-display font-bold text-lg text-[#49344F]">All caught up</p>
          <p className="text-sm text-[#49344F]/70 mt-1">
            When you join or post a plan, updates will land right here.
          </p>
        </div>
      )}
    </section>
  );
};
