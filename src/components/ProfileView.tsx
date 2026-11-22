import React, { useState } from 'react';
import { Check, MapPin, Pencil, RotateCcw } from 'lucide-react';
import type { MoodCategory, UserProfile } from '../types/plansy';

interface ProfileViewProps {
  profile: UserProfile;
  joinedCount: number;
  hostedCount: number;
  savedCount: number;
  onUpdateProfile: (next: UserProfile) => void;
  onResetDemo: () => void;
}

const MOODS: MoodCategory[] = ['Sports', 'Food', 'Outdoors'];

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  joinedCount,
  hostedCount,
  savedCount,
  onUpdateProfile,
  onResetDemo,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<UserProfile>(profile);

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const toggleMood = (mood: MoodCategory) => {
    const exists = profile.favoriteMoods.includes(mood);
    const nextMoods = exists
      ? profile.favoriteMoods.filter((m) => m !== mood)
      : [...profile.favoriteMoods, mood];
    onUpdateProfile({ ...profile, favoriteMoods: nextMoods });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...draft,
      name: draft.name.trim() || profile.name,
      neighborhood: draft.neighborhood.trim() || profile.neighborhood,
    });
    setIsEditing(false);
  };

  return (
    <section className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl border-2 border-[#49344F]/15 retro-card-shadow p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#FFB52E] border-2 border-[#49344F] retro-shadow-sm flex items-center justify-center font-display font-extrabold text-2xl text-[#49344F] shrink-0">
              {initials}
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#49344F]">
                {profile.name}
              </h1>
              <div className="flex items-center gap-2 text-sm font-medium text-[#49344F]/70 mt-0.5">
                <span>{profile.handle}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C22358]" aria-hidden="true" />
                  {profile.neighborhood}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraft(profile);
              setIsEditing((prev) => !prev);
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFF1D6] border-2 border-[#49344F] text-sm font-bold text-[#49344F] hover:bg-[#FFB52E]/50 flex items-center gap-1.5 self-start sm:self-center"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
            <span>{isEditing ? 'Close editor' : 'Edit profile'}</span>
          </button>
        </div>

        {!isEditing ? (
          <p className="mt-5 text-sm sm:text-base text-[#49344F]/85 leading-relaxed">
            {profile.bio}
          </p>
        ) : (
          <form onSubmit={handleSave} className="mt-5 space-y-3 pt-4 border-t border-[#49344F]/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="prof-name" className="block text-xs font-bold text-[#49344F] mb-1">
                  Display name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FFF9EE] border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium"
                />
              </div>
              <div>
                <label htmlFor="prof-hood" className="block text-xs font-bold text-[#49344F] mb-1">
                  Neighborhood
                </label>
                <input
                  id="prof-hood"
                  type="text"
                  value={draft.neighborhood}
                  onChange={(e) => setDraft({ ...draft, neighborhood: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FFF9EE] border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium"
                />
              </div>
            </div>
            <div>
              <label htmlFor="prof-bio" className="block text-xs font-bold text-[#49344F] mb-1">
                Short bio
              </label>
              <textarea
                id="prof-bio"
                rows={2}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-[#FFF9EE] border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium resize-none"
              />
            </div>
            <button
              type="submit"
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[#4CC9B0] text-[#49344F] font-bold text-sm border-2 border-[#49344F] retro-shadow-sm"
            >
              Save changes
            </button>
          </form>
        )}

        <div className="mt-6 pt-5 border-t border-[#49344F]/10 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="font-display text-2xl font-extrabold text-[#49344F] tabular-nums">
              {joinedCount}
            </div>
            <div className="text-xs font-semibold text-[#49344F]/65 mt-0.5">Plans joined</div>
          </div>
          <div>
            <div className="font-display text-2xl font-extrabold text-[#49344F] tabular-nums">
              {hostedCount}
            </div>
            <div className="text-xs font-semibold text-[#49344F]/65 mt-0.5">Hosted</div>
          </div>
          <div>
            <div className="font-display text-2xl font-extrabold text-[#49344F] tabular-nums">
              {savedCount}
            </div>
            <div className="text-xs font-semibold text-[#49344F]/65 mt-0.5">Saved</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border-2 border-[#49344F]/15 retro-card-shadow p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#49344F]">Go-to moods</h2>
          <p className="text-xs text-[#49344F]/65 mt-0.5">
            Tap to tune what Plansy highlights for your weekend.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {MOODS.map((mood) => {
            const active = profile.favoriteMoods.includes(mood);
            const activeBg =
              mood === 'Sports'
                ? 'bg-[#FF4F87] text-white'
                : mood === 'Food'
                  ? 'bg-[#FFB52E] text-[#49344F]'
                  : 'bg-[#4CC9B0] text-[#49344F]';

            return (
              <button
                key={mood}
                type="button"
                onClick={() => toggleMood(mood)}
                className={`min-h-[44px] px-4 py-2 rounded-2xl border-2 border-[#49344F] font-bold text-sm flex items-center gap-1.5 transition-all ${
                  active ? `${activeBg} retro-shadow-sm` : 'bg-[#FFF9EE] text-[#49344F]/70'
                }`}
              >
                {active && <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />}
                <span>{mood}</span>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#49344F]/10 flex items-center justify-between gap-4">
          <div className="text-xs text-[#49344F]/65">
            Want a fresh start with the demo activities?
          </div>
          <button
            type="button"
            onClick={onResetDemo}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#49344F] hover:bg-[#FFF1D6] flex items-center gap-1.5 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset demo data</span>
          </button>
        </div>
      </div>
    </section>
  );
};
