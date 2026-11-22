import React, { useState } from 'react';
import { Bookmark, Calendar, Check, Clock, MapPin, Sparkles } from 'lucide-react';
import type { Activity, MoodCategory } from '../types/plansy';

interface ActivityCardProps {
  activity: Activity;
  isJoined: boolean;
  isSaved: boolean;
  onToggleJoin: (id: string) => void;
  onToggleSave: (id: string) => void;
  onOpenDetail: (activity: Activity) => void;
}

const MOOD_ACCENT: Record<MoodCategory, { bar: string; text: string; fallbackBg: string }> = {
  Sports: {
    bar: 'bg-[#FF4F87]',
    text: 'text-[#C22358]',
    fallbackBg: 'from-[#FFE0EC] via-[#FFF1D6] to-[#FFD1DF]',
  },
  Food: {
    bar: 'bg-[#FFB52E]',
    text: 'text-[#9E5B00]',
    fallbackBg: 'from-[#FFE8B8] via-[#FFF1D6] to-[#FFD996]',
  },
  Outdoors: {
    bar: 'bg-[#4CC9B0]',
    text: 'text-[#177865]',
    fallbackBg: 'from-[#D4F5EE] via-[#FFF1D6] to-[#B7EBDF]',
  },
};

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  isJoined,
  isSaved,
  onToggleJoin,
  onToggleSave,
  onOpenDetail,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const spotsLeft = Math.max(0, activity.spotsTotal - activity.spotsTaken);
  const isFull = spotsLeft === 0 && !isJoined;
  const fillPercent = Math.min(100, Math.round((activity.spotsTaken / activity.spotsTotal) * 100));
  const moodStyle = MOOD_ACCENT[activity.mood];

  return (
    <article className="group flex flex-col bg-white rounded-3xl border-2 border-[#49344F]/15 retro-card-shadow overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF1D6]">
        <button
          type="button"
          onClick={() => onOpenDetail(activity)}
          className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF4F87]"
          aria-label={`View details for ${activity.title}`}
        >
          {!imgFailed ? (
            <img
              src={activity.image}
              alt={activity.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${moodStyle.fallbackBg} flex flex-col items-center justify-center p-6 text-center`}
            >
              <Sparkles className="w-8 h-8 text-[#49344F] mb-2" aria-hidden="true" />
              <span className="font-display font-bold text-lg text-[#49344F]">
                {activity.title}
              </span>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(activity.id);
          }}
          aria-label={isSaved ? `Remove ${activity.title} from saved` : `Save ${activity.title}`}
          aria-pressed={isSaved}
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#FF4F87]"
        >
          <span
            className={`w-10 h-10 rounded-full border-2 border-[#49344F] flex items-center justify-center transition-colors duration-150 ${
              isSaved
                ? 'bg-[#FFB52E] text-[#49344F]'
                : 'bg-[#FFF9EE]/95 text-[#49344F] hover:bg-[#FFF1D6]'
            }`}
          >
            <Bookmark
              className={`w-[18px] h-[18px] ${isSaved ? 'fill-[#49344F]' : ''}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </div>

      <div className="flex-1 flex flex-col p-5 gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className={moodStyle.text}>{activity.mood}</span>
          <span className="text-[#49344F]/35" aria-hidden="true">
            ·
          </span>
          <span className="text-[#49344F]/70 truncate">
            Hosted by {activity.hostName}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(activity)}
          className="text-left focus-visible:outline-2 focus-visible:outline-[#FF4F87] rounded-lg"
        >
          <h3 className="font-display text-xl font-bold text-[#49344F] leading-snug group-hover:text-[#C22358] transition-colors duration-150">
            {activity.title}
          </h3>
        </button>

        <div className="space-y-1.5 text-sm text-[#49344F]/85">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 shrink-0 text-[#49344F]/60" aria-hidden="true" />
            <span className="font-medium">{activity.date}</span>
            <span className="text-[#49344F]/35" aria-hidden="true">
              ·
            </span>
            <Clock className="w-4 h-4 shrink-0 text-[#49344F]/60" aria-hidden="true" />
            <span className="font-medium tabular-nums">{activity.time}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0 text-[#C22358]" aria-hidden="true" />
            <span className="truncate">
              {activity.location}
            </span>
            <span className="text-[#49344F]/35 shrink-0" aria-hidden="true">
              ·
            </span>
            <span className="text-[#49344F]/65 font-medium tabular-nums shrink-0">
              {activity.distanceMiles} mi
            </span>
          </div>
        </div>

        <div className="text-xs font-semibold text-[#49344F]/70 leading-relaxed">
          {activity.vibeTags.map((tag, idx) => (
            <React.Fragment key={tag}>
              {idx > 0 && (
                <span className="mx-1.5 text-[#49344F]/30" aria-hidden="true">
                  ·
                </span>
              )}
              <span>#{tag}</span>
            </React.Fragment>
          ))}
        </div>

        <div className="mt-auto pt-3.5 border-t border-[#49344F]/10 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between text-xs font-bold tabular-nums mb-1.5">
              <span className={isFull ? 'text-[#C22358]' : 'text-[#49344F]'}>
                {isFull
                  ? 'Spotlist full'
                  : `${spotsLeft} ${spotsLeft === 1 ? 'spot' : 'spots'} left`}
              </span>
              <span className="text-[#49344F]/55">
                {activity.spotsTaken}/{activity.spotsTotal}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#FFF1D6] overflow-hidden">
              <div
                className={`h-full rounded-full ${moodStyle.bar} transition-all duration-200`}
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            disabled={isFull}
            onClick={() => onToggleJoin(activity.id)}
            className={`min-h-[42px] px-4 py-2 rounded-xl font-semibold text-sm border-2 border-[#49344F] transition-all duration-150 whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F87] ${
              isJoined
                ? 'bg-[#4CC9B0] text-[#49344F] retro-shadow-sm'
                : isFull
                  ? 'bg-[#FFF1D6] text-[#49344F]/45 border-[#49344F]/25 cursor-not-allowed'
                  : 'bg-[#FF4F87] text-white retro-shadow-sm hover:-translate-y-0.5 active:translate-y-0'
            }`}
          >
            {isJoined ? (
              <>
                <Check className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
                <span>Going</span>
              </>
            ) : isFull ? (
              <span>Full</span>
            ) : (
              <span>Join</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
