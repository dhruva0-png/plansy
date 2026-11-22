import React, { useEffect, useMemo, useState } from 'react';
import {
  Dumbbell,
  Search,
  SlidersHorizontal,
  Trees,
  Utensils,
  X,
} from 'lucide-react';
import { ActivityCard } from './components/ActivityCard';
import { ActivityDetailModal } from './components/ActivityDetailModal';
import { BottomNav } from './components/BottomNav';
import { CreatePlanModal } from './components/CreatePlanModal';
import { LoopArrowDoodle, SparkDoodle, SquiggleUnderline, StarDoodle } from './components/Doodles';
import { Header } from './components/Header';
import { MyPlansView } from './components/MyPlansView';
import { NotificationsView } from './components/NotificationsView';
import { ProfileView } from './components/ProfileView';
import {
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
} from './data/demoActivities';
import type {
  Activity,
  MoodCategory,
  NavTab,
  NotificationItem,
  UserProfile,
} from './types/plansy';

type SortMode = 'soonest' | 'closest' | 'spots';

const STORAGE_KEY = 'plansy_demo_state_v1';

interface SavedState {
  activities: Activity[];
  joinedIds: string[];
  savedIds: string[];
  notifications: NotificationItem[];
  profile: UserProfile;
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedState>;
      if (Array.isArray(parsed.activities) && parsed.activities.length > 0) {
        return {
          activities: parsed.activities,
          joinedIds: Array.isArray(parsed.joinedIds) ? parsed.joinedIds : ['plan-runclub'],
          savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : ['plan-kayak'],
          notifications: Array.isArray(parsed.notifications)
            ? parsed.notifications
            : INITIAL_NOTIFICATIONS,
          profile: parsed.profile ?? INITIAL_PROFILE,
        };
      }
    }
  } catch {
    // Ignore malformed local storage
  }
  return {
    activities: INITIAL_ACTIVITIES,
    joinedIds: ['plan-runclub'],
    savedIds: ['plan-kayak'],
    notifications: INITIAL_NOTIFICATIONS,
    profile: INITIAL_PROFILE,
  };
}

const MOOD_CARDS: {
  id: MoodCategory;
  label: string;
  tagline: string;
  bg: string;
  activeBg: string;
  iconBg: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'Sports',
    label: 'Sports',
    tagline: 'Courts, runs & rallies',
    bg: 'bg-[#FFE6EE] hover:bg-[#FFD6E4]',
    activeBg: 'bg-[#FF4F87] text-white',
    iconBg: 'bg-[#FF4F87] text-white',
    icon: Dumbbell,
  },
  {
    id: 'Food',
    label: 'Food',
    tagline: 'Crawls, tastings & bites',
    bg: 'bg-[#FFF0CC] hover:bg-[#FFE6AD]',
    activeBg: 'bg-[#FFB52E] text-[#49344F]',
    iconBg: 'bg-[#FFB52E] text-[#49344F]',
    icon: Utensils,
  },
  {
    id: 'Outdoors',
    label: 'Outdoors',
    tagline: 'Lakes, parks & trails',
    bg: 'bg-[#DCF7F1] hover:bg-[#C6F2E8]',
    activeBg: 'bg-[#4CC9B0] text-[#49344F]',
    iconBg: 'bg-[#4CC9B0] text-[#49344F]',
    icon: Trees,
  },
];

export default function App() {
  const [initialState] = useState<SavedState>(() => loadSavedState());

  const [activities, setActivities] = useState<Activity[]>(initialState.activities);
  const [joinedIds, setJoinedIds] = useState<string[]>(initialState.joinedIds);
  const [savedIds, setSavedIds] = useState<string[]>(initialState.savedIds);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initialState.notifications
  );
  const [profile, setProfile] = useState<UserProfile>(initialState.profile);

  const [activeTab, setActiveTab] = useState<NavTab>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodCategory | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>('soonest');
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: SavedState = {
        activities,
        joinedIds,
        savedIds,
        notifications,
        profile,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [activities, joinedIds, savedIds, notifications, profile]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const selectedActivity = useMemo(
    () => activities.find((a) => a.id === selectedActivityId) ?? null,
    [activities, selectedActivityId]
  );

  const filteredActivities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activities.filter((item) => {
      if (selectedMood && item.mood !== selectedMood) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.neighborhood.toLowerCase().includes(q) ||
        item.hostName.toLowerCase().includes(q) ||
        item.mood.toLowerCase().includes(q) ||
        item.vibeTags.some((tag) => tag.toLowerCase().includes(q))
      );
    });

    if (sortMode === 'closest') {
      return [...list].sort((a, b) => a.distanceMiles - b.distanceMiles);
    }
    if (sortMode === 'spots') {
      return [...list].sort(
        (a, b) => b.spotsTotal - b.spotsTaken - (a.spotsTotal - a.spotsTaken)
      );
    }
    return list;
  }, [activities, searchQuery, selectedMood, sortMode]);

  const moodCounts = useMemo(() => {
    const counts: Record<MoodCategory, number> = { Sports: 0, Food: 0, Outdoors: 0 };
    activities.forEach((a) => {
      counts[a.mood] += 1;
    });
    return counts;
  }, [activities]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const userInitials = useMemo(
    () =>
      profile.name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    [profile.name]
  );

  const handleToggleJoin = (id: string) => {
    const target = activities.find((a) => a.id === id);
    if (!target) return;

    const alreadyJoined = joinedIds.includes(id);
    if (alreadyJoined) {
      setJoinedIds((prev) => prev.filter((item) => item !== id));
      setActivities((prev) =>
        prev.map((a) => (a.id === id ? { ...a, spotsTaken: Math.max(0, a.spotsTaken - 1) } : a))
      );
      showToast(`Left "${target.title}"`);
    } else {
      if (target.spotsTaken >= target.spotsTotal) return;
      setJoinedIds((prev) => [...prev, id]);
      setActivities((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, spotsTaken: Math.min(a.spotsTotal, a.spotsTaken + 1) } : a
        )
      );
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: `You're in for ${target.title}`,
        message: `${target.date} at ${target.time} · ${target.location}`,
        timeAgo: 'Just now',
        unread: true,
        activityId: target.id,
        accent: 'mint',
      };
      setNotifications((prev) => [newNotif, ...prev]);
      showToast(`You're going to "${target.title}"!`);
    }
  };

  const handleToggleSave = (id: string) => {
    const target = activities.find((a) => a.id === id);
    const exists = savedIds.includes(id);
    setSavedIds((prev) => (exists ? prev.filter((i) => i !== id) : [...prev, id]));
    if (target) {
      showToast(exists ? `Removed bookmark` : `Saved "${target.title}"`);
    }
  };

  const handleCreatePlan = (
    draft: Omit<Activity, 'id' | 'spotsTaken' | 'hostName' | 'hostInitials' | 'hostColor'>
  ) => {
    const newId = `plan-${Date.now()}`;
    const created: Activity = {
      ...draft,
      id: newId,
      spotsTaken: 1,
      hostName: profile.name,
      hostInitials: userInitials || 'ME',
      hostColor: '#FF4F87',
      isUserHost: true,
    };
    setActivities((prev) => [created, ...prev]);
    setJoinedIds((prev) => [newId, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Your plan is live!`,
        message: `"${created.title}" is now visible in Plans near you.`,
        timeAgo: 'Just now',
        unread: true,
        activityId: newId,
        accent: 'pink',
      },
      ...prev,
    ]);
    setActiveTab('explore');
    setSelectedMood(null);
    setSearchQuery('');
    showToast(`Published "${created.title}"!`);
  };

  const handleShare = async (activity: Activity) => {
    const shareText = `Join me on Plansy: ${activity.title} (${activity.date} at ${activity.time} · ${activity.location})`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      showToast('Plan invite copied to clipboard');
    } catch {
      showToast('Invite ready to share');
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked read');
  };

  const handleOpenNotification = (notif: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n))
    );
    if (notif.activityId) {
      setSelectedActivityId(notif.activityId);
    }
  };

  const handleResetDemo = () => {
    setActivities(INITIAL_ACTIVITIES);
    setJoinedIds(['plan-runclub']);
    setSavedIds(['plan-kayak']);
    setNotifications(INITIAL_NOTIFICATIONS);
    setProfile(INITIAL_PROFILE);
    setSelectedMood(null);
    setSearchQuery('');
    localStorage.removeItem(STORAGE_KEY);
    showToast('Demo activities restored');
  };

  const hostedCount = activities.filter((a) => a.isUserHost).length;

  return (
    <div className="min-h-screen bg-[#FFF9EE] text-[#49344F] flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenCreate={() => setIsCreateOpen(true)}
        unreadCount={unreadCount}
        userInitials={userInitials}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 md:pb-14">
        {activeTab === 'explore' && (
          <div className="space-y-8 sm:space-y-10">
            {/* Hero + Search */}
            <section className="relative rounded-3xl bg-[#FFF1D6] border-2 border-[#49344F]/15 p-5 sm:p-8 lg:p-10 overflow-hidden">
              <StarDoodle
                className="w-7 h-7 sm:w-9 sm:h-9 absolute top-4 right-5 sm:top-7 sm:right-10 rotate-12 pointer-events-none"
                color="#FFB52E"
              />
              <SparkDoodle
                className="w-6 h-6 sm:w-8 sm:h-8 absolute bottom-5 right-6 sm:bottom-8 sm:right-24 -rotate-12 pointer-events-none hidden sm:block"
                color="#4CC9B0"
              />

              <div className="max-w-2xl relative z-10">
                <div className="inline-flex items-center gap-2 mb-2">
                  <SparkDoodle className="w-5 h-5" color="#FF4F87" />
                  <span className="text-xs sm:text-sm font-bold text-[#49344F]/80">
                    {profile.neighborhood} · Local hangout feed
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#49344F] tracking-tight leading-[1.03] text-balance">
                  Got plans?
                </h1>
                <div className="mt-1.5 inline-block relative">
                  <p className="font-display text-xl sm:text-2xl lg:text-[28px] font-bold text-[#C22358] leading-snug">
                    Or looking for some?
                  </p>
                  <SquiggleUnderline className="w-44 sm:w-56 h-3 mt-0.5" />
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search
                      className="w-5 h-5 text-[#49344F]/55 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search pickleball, tacos, sunrise kayak..."
                      aria-label="Search activities"
                      className="w-full h-12 sm:h-[52px] pl-11 pr-10 rounded-2xl bg-white border-2 border-[#49344F] retro-shadow-sm text-sm sm:text-base font-medium text-[#49344F] placeholder:text-[#49344F]/45 focus:outline-none focus:ring-2 focus:ring-[#FF4F87]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full hover:bg-[#FFF1D6] flex items-center justify-center text-[#49344F]"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Explore by mood */}
            <section aria-labelledby="mood-heading" className="space-y-3.5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <h2
                    id="mood-heading"
                    className="font-display text-xl sm:text-2xl font-extrabold text-[#49344F]"
                  >
                    Explore by mood
                  </h2>
                  <LoopArrowDoodle className="w-6 h-6 hidden sm:block" />
                </div>

                {selectedMood && (
                  <button
                    type="button"
                    onClick={() => setSelectedMood(null)}
                    className="text-xs sm:text-sm font-bold text-[#C22358] hover:underline whitespace-nowrap shrink-0"
                  >
                    Show all moods
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {MOOD_CARDS.map((mood) => {
                  const Icon = mood.icon;
                  const isActive = selectedMood === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setSelectedMood((prev) => (prev === mood.id ? null : mood.id))
                      }
                      className={`group rounded-2xl sm:rounded-3xl border-2 border-[#49344F] p-3 sm:p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F87] ${
                        isActive
                          ? `${mood.activeBg} retro-shadow -translate-y-0.5`
                          : `${mood.bg} text-[#49344F] retro-shadow-sm hover:-translate-y-0.5`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                        <span
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border-2 border-[#49344F] flex items-center justify-center shrink-0 ${
                            isActive ? 'bg-white text-[#49344F]' : mood.iconBg
                          }`}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-xs font-bold tabular-nums ${
                            isActive ? 'opacity-90' : 'text-[#49344F]/65'
                          }`}
                        >
                          {moodCounts[mood.id]}
                        </span>
                      </div>

                      <div className="font-display font-extrabold text-sm sm:text-lg leading-tight">
                        {mood.label}
                      </div>
                      <div
                        className={`hidden sm:block text-xs font-medium mt-0.5 ${
                          isActive ? 'opacity-90' : 'text-[#49344F]/70'
                        }`}
                      >
                        {mood.tagline}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Plans near you */}
            <section aria-labelledby="nearby-heading" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    id="nearby-heading"
                    className="font-display text-2xl sm:text-3xl font-extrabold text-[#49344F]"
                  >
                    Plans near you
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#49344F]/70 mt-0.5 tabular-nums">
                    {filteredActivities.length}{' '}
                    {filteredActivities.length === 1 ? 'activity' : 'activities'}
                    {selectedMood ? ` in ${selectedMood}` : ''}
                    {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 bg-[#FFF1D6] p-1 rounded-xl border border-[#49344F]/15">
                  <SlidersHorizontal
                    className="w-3.5 h-3.5 text-[#49344F]/60 ml-2 mr-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  {(
                    [
                      { id: 'soonest', label: 'Soonest' },
                      { id: 'closest', label: 'Closest' },
                      { id: 'spots', label: 'Most spots' },
                    ] as { id: SortMode; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortMode(opt.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                        sortMode === opt.id
                          ? 'bg-white text-[#49344F] shadow-sm'
                          : 'text-[#49344F]/65 hover:text-[#49344F]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredActivities.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredActivities.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      isJoined={joinedIds.includes(activity.id)}
                      isSaved={savedIds.includes(activity.id)}
                      onToggleJoin={handleToggleJoin}
                      onToggleSave={handleToggleSave}
                      onOpenDetail={(item) => setSelectedActivityId(item.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl bg-white border-2 border-[#49344F]/15 retro-card-shadow p-8 sm:p-12 text-center max-w-lg mx-auto">
                  <StarDoodle className="w-9 h-9 mx-auto mb-3" color="#FFB52E" />
                  <h3 className="font-display text-xl font-bold text-[#49344F]">
                    No matching plans yet
                  </h3>
                  <p className="text-sm text-[#49344F]/70 mt-1 mb-5">
                    Try clearing your search or start a fresh hangout yourself.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMood(null);
                        setSearchQuery('');
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-2xl bg-[#FFF1D6] border-2 border-[#49344F] text-sm font-bold text-[#49344F]"
                    >
                      Reset filters
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsCreateOpen(true)}
                      className="min-h-[44px] px-5 py-2 rounded-2xl bg-[#FF4F87] text-white border-2 border-[#49344F] retro-shadow-sm text-sm font-bold"
                    >
                      Create a plan
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'my-plans' && (
          <MyPlansView
            activities={activities}
            joinedIds={joinedIds}
            savedIds={savedIds}
            onToggleJoin={handleToggleJoin}
            onToggleSave={handleToggleSave}
            onOpenDetail={(item) => setSelectedActivityId(item.id)}
            onOpenCreate={() => setIsCreateOpen(true)}
            onGoExplore={() => setActiveTab('explore')}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsView
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onOpenNotification={handleOpenNotification}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            profile={profile}
            joinedCount={joinedIds.length}
            hostedCount={hostedCount}
            savedCount={savedIds.length}
            onUpdateProfile={(next) => {
              setProfile(next);
              showToast('Profile updated');
            }}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenCreate={() => setIsCreateOpen(true)}
        unreadCount={unreadCount}
      />

      <ActivityDetailModal
        activity={selectedActivity}
        isJoined={selectedActivity ? joinedIds.includes(selectedActivity.id) : false}
        isSaved={selectedActivity ? savedIds.includes(selectedActivity.id) : false}
        onClose={() => setSelectedActivityId(null)}
        onToggleJoin={handleToggleJoin}
        onToggleSave={handleToggleSave}
        onShare={handleShare}
      />

      <CreatePlanModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreatePlan={handleCreatePlan}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-[#49344F] text-[#FFF1D6] text-sm font-bold border-2 border-[#FFB52E] shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
