import React from 'react';
import { Plus, User } from 'lucide-react';
import type { NavTab } from '../types/plansy';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenCreate: () => void;
  unreadCount: number;
  userInitials: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenCreate,
  unreadCount,
  userInitials,
}) => {
  const navItems: { id: NavTab; label: string }[] = [
    { id: 'explore', label: 'Explore' },
    { id: 'my-plans', label: 'My Plans' },
    { id: 'notifications', label: unreadCount > 0 ? `Notifications (${unreadCount})` : 'Notifications' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FFF9EE]/95 backdrop-blur-md border-b border-[#49344F]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          className="shrink-0 flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F87]"
          aria-label="Plansy home"
        >
          <img
            src="/assets/aistudio/Playful_Plansy_Location_Logo_a9e7f5ba.png"
            alt="Plansy"
            className="h-9 md:h-10 w-auto object-contain block rounded-lg"
          />
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#49344F]/75"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4F87] ${
                  isActive
                    ? 'text-[#49344F]'
                    : 'hover:text-[#49344F]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-[#FF4F87]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCreate}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF4F87] text-white font-semibold text-sm border-2 border-[#49344F] retro-shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49344F]"
          >
            <Plus className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
            <span>Create Plan</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open profile"
            className={`md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F87]`}
          >
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#49344F] font-display font-bold text-sm transition-colors duration-150 ${
                activeTab === 'profile'
                  ? 'bg-[#FF4F87] text-white'
                  : 'bg-[#FFB52E] text-[#49344F]'
              }`}
            >
              {userInitials || <User className="w-5 h-5" aria-hidden="true" />}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
