import React from 'react';
import { Bell, CalendarCheck2, Compass, Plus, User } from 'lucide-react';
import type { NavTab } from '../types/plansy';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenCreate: () => void;
  unreadCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenCreate,
  unreadCount,
}) => {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-t-2 border-[#49344F]/12 pb-safe"
    >
      <div className="max-w-lg mx-auto grid grid-cols-5 items-center h-[60px] px-1">
        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FF4F87] ${
            activeTab === 'explore' ? 'text-[#C82359]' : 'text-[#49344F]/65 hover:text-[#49344F]'
          }`}
        >
          <Compass
            className={`w-[21px] h-[21px] ${activeTab === 'explore' ? 'stroke-[2.5]' : 'stroke-[2]'}`}
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
            Explore
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('my-plans')}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FF4F87] ${
            activeTab === 'my-plans' ? 'text-[#C82359]' : 'text-[#49344F]/65 hover:text-[#49344F]'
          }`}
        >
          <CalendarCheck2
            className={`w-[21px] h-[21px] ${activeTab === 'my-plans' ? 'stroke-[2.5]' : 'stroke-[2]'}`}
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
            My Plans
          </span>
        </button>

        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={onOpenCreate}
            aria-label="Create new plan"
            className="-mt-4 w-12 h-12 rounded-2xl bg-[#FF4F87] text-white border-2 border-[#49344F] retro-shadow-sm flex items-center justify-center active:scale-95 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49344F]"
          >
            <Plus className="w-6 h-6 stroke-[2.75]" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('notifications')}
          className={`relative min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FF4F87] ${
            activeTab === 'notifications'
              ? 'text-[#C82359]'
              : 'text-[#49344F]/65 hover:text-[#49344F]'
          }`}
        >
          <span className="relative">
            <Bell
              className={`w-[21px] h-[21px] ${
                activeTab === 'notifications' ? 'stroke-[2.5]' : 'stroke-[2]'
              }`}
              aria-hidden="true"
            />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FF4F87] text-white text-[10px] font-bold tabular-nums flex items-center justify-center border border-[#FFFDF8]">
                {unreadCount}
              </span>
            )}
          </span>
          <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
            Notifications
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FF4F87] ${
            activeTab === 'profile' ? 'text-[#C82359]' : 'text-[#49344F]/65 hover:text-[#49344F]'
          }`}
        >
          <User
            className={`w-[21px] h-[21px] ${activeTab === 'profile' ? 'stroke-[2.5]' : 'stroke-[2]'}`}
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
            Profile
          </span>
        </button>
      </div>
    </nav>
  );
};
