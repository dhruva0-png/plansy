import React, { useState } from 'react';
import { CalendarPlus, Compass } from 'lucide-react';
import type { Activity } from '../types/plansy';
import { ActivityCard } from './ActivityCard';

interface MyPlansViewProps {
  activities: Activity[];
  joinedIds: string[];
  savedIds: string[];
  onToggleJoin: (id: string) => void;
  onToggleSave: (id: string) => void;
  onOpenDetail: (activity: Activity) => void;
  onOpenCreate: () => void;
  onGoExplore: () => void;
}

type PlansSubTab = 'going' | 'hosting' | 'saved';

export const MyPlansView: React.FC<MyPlansViewProps> = ({
  activities,
  joinedIds,
  savedIds,
  onToggleJoin,
  onToggleSave,
  onOpenDetail,
  onOpenCreate,
  onGoExplore,
}) => {
  const [subTab, setSubTab] = useState<PlansSubTab>('going');

  const goingPlans = activities.filter((a) => joinedIds.includes(a.id));
  const hostingPlans = activities.filter((a) => a.isUserHost);
  const savedPlans = activities.filter((a) => savedIds.includes(a.id));

  const visiblePlans =
    subTab === 'going' ? goingPlans : subTab === 'hosting' ? hostingPlans : savedPlans;

  const tabs: { id: PlansSubTab; label: string; count: number }[] = [
    { id: 'going', label: 'Going', count: goingPlans.length },
    { id: 'hosting', label: 'Hosting', count: hostingPlans.length },
    { id: 'saved', label: 'Saved', count: savedPlans.length },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#49344F] tracking-tight">
            Your lineup
          </h1>
          <p className="text-sm sm:text-base text-[#49344F]/75 mt-1">
            Keep track of plans you joined, hosted, or bookmarked for later.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="My Plans filter"
          className="inline-flex p-1.5 rounded-2xl bg-[#FFF1D6] border-2 border-[#49344F]/15 self-start"
        >
          {tabs.map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`min-h-[40px] px-4 py-1.5 rounded-xl text-sm font-bold transition-all duration-150 whitespace-nowrap flex items-center gap-1.5 ${
                  active
                    ? 'bg-white text-[#49344F] border border-[#49344F] retro-shadow-sm'
                    : 'text-[#49344F]/70 hover:text-[#49344F]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="tabular-nums text-xs opacity-70">{tab.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {visiblePlans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePlans.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              isJoined={joinedIds.includes(activity.id)}
              isSaved={savedIds.includes(activity.id)}
              onToggleJoin={onToggleJoin}
              onToggleSave={onToggleSave}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border-2 border-[#49344F]/15 retro-card-shadow p-8 sm:p-12 text-center max-w-lg mx-auto">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#FFF1D6] border-2 border-[#49344F] flex items-center justify-center text-[#49344F]">
            {subTab === 'hosting' ? (
              <CalendarPlus className="w-7 h-7" aria-hidden="true" />
            ) : (
              <Compass className="w-7 h-7" aria-hidden="true" />
            )}
          </div>
          <h2 className="font-display text-xl font-bold text-[#49344F]">
            {subTab === 'going'
              ? 'Nothing on the calendar yet'
              : subTab === 'hosting'
                ? 'No hosted plans yet'
                : 'No saved plans yet'}
          </h2>
          <p className="text-sm text-[#49344F]/70 mt-1.5 mb-5">
            {subTab === 'hosting'
              ? 'Got an idea for a coffee walk, court game, or picnic? Drop a plan in seconds.'
              : 'Browse local activities and tap Join or Bookmark to build your weekend.'}
          </p>
          <button
            type="button"
            onClick={subTab === 'hosting' ? onOpenCreate : onGoExplore}
            className="min-h-[44px] px-6 py-2.5 rounded-2xl bg-[#FF4F87] text-white font-display font-bold text-sm border-2 border-[#49344F] retro-shadow-sm hover:-translate-y-0.5 transition-transform"
          >
            {subTab === 'hosting' ? 'Create a plan' : 'Explore nearby'}
          </button>
        </div>
      )}
    </section>
  );
};
