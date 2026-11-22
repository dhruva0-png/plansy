import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Calendar,
  Check,
  Clock,
  MapPin,
  Share2,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { Activity } from '../types/plansy';

interface ActivityDetailModalProps {
  activity: Activity | null;
  isJoined: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleJoin: (id: string) => void;
  onToggleSave: (id: string) => void;
  onShare: (activity: Activity) => void;
}

export const ActivityDetailModal: React.FC<ActivityDetailModalProps> = ({
  activity,
  isJoined,
  isSaved,
  onClose,
  onToggleJoin,
  onToggleSave,
  onShare,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [activity?.id]);

  useEffect(() => {
    if (!activity) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activity, onClose]);

  if (!activity) return null;

  const spotsLeft = Math.max(0, activity.spotsTotal - activity.spotsTaken);
  const isFull = spotsLeft === 0 && !isJoined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#49344F]/55 backdrop-blur-sm p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90vh] bg-[#FFFDF9] rounded-t-3xl sm:rounded-3xl border-2 border-[#49344F] retro-shadow flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-[#FFFDF9]">
          <span className="w-10 h-1.5 rounded-full bg-[#49344F]/20" aria-hidden="true" />
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#FFF1D6] shrink-0 overflow-hidden">
          {!imgFailed ? (
            <img
              src={activity.image}
              alt={activity.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#FFF1D6] p-6">
              <Sparkles className="w-9 h-9 text-[#49344F] mb-2" aria-hidden="true" />
              <span className="font-display font-bold text-lg text-[#49344F]">
                {activity.title}
              </span>
            </div>
          )}

          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onShare(activity)}
              aria-label="Share plan"
              className="w-10 h-10 rounded-full bg-[#FFF9EE]/95 border-2 border-[#49344F] text-[#49344F] flex items-center justify-center hover:bg-[#FFF1D6] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF4F87]"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(activity.id)}
              aria-label={isSaved ? 'Remove bookmark' : 'Bookmark plan'}
              className={`w-10 h-10 rounded-full border-2 border-[#49344F] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#FF4F87] ${
                isSaved ? 'bg-[#FFB52E] text-[#49344F]' : 'bg-[#FFF9EE]/95 text-[#49344F] hover:bg-[#FFF1D6]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#49344F]' : ''}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close plan details"
              className="w-10 h-10 rounded-full bg-[#FFF9EE]/95 border-2 border-[#49344F] text-[#49344F] flex items-center justify-center hover:bg-[#FFF1D6] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF4F87]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          <div>
            <div className="text-xs font-bold text-[#C22358] mb-1.5">
              {activity.mood}
              <span className="mx-1.5 text-[#49344F]/35" aria-hidden="true">
                ·
              </span>
              <span className="text-[#49344F]/70">{activity.neighborhood}</span>
            </div>
            <h2
              id="plan-detail-title"
              className="font-display text-2xl font-extrabold text-[#49344F] leading-tight"
            >
              {activity.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FFF1D6]/75 border border-[#49344F]/12 text-sm">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#49344F]" aria-hidden="true" />
              <span className="font-semibold text-[#49344F]">{activity.date}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#49344F]" aria-hidden="true" />
              <span className="font-semibold text-[#49344F] tabular-nums">{activity.time}</span>
            </div>
            <div className="flex items-center gap-2.5 sm:col-span-2">
              <MapPin className="w-4 h-4 text-[#C22358] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-[#49344F]">
                {activity.location} ({activity.distanceMiles} mi away)
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-[#49344F]">About the plan</h3>
            <p className="text-sm text-[#49344F]/85 leading-relaxed">{activity.description}</p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display font-bold text-sm text-[#49344F]">What to bring</h3>
            <p className="text-sm text-[#49344F]/80">{activity.whatToBring}</p>
          </div>

          <div className="text-xs font-semibold text-[#49344F]/75">
            {activity.vibeTags.map((tag, i) => (
              <React.Fragment key={tag}>
                {i > 0 && (
                  <span className="mx-1.5 text-[#49344F]/30" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>#{tag}</span>
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#49344F]/10">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full border-2 border-[#49344F] flex items-center justify-center font-display font-bold text-xs text-white"
                style={{ backgroundColor: activity.hostColor }}
              >
                {activity.hostInitials}
              </div>
              <div>
                <div className="text-xs text-[#49344F]/65 font-medium">Hosted by</div>
                <div className="text-sm font-bold text-[#49344F]">{activity.hostName}</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-sm font-bold text-[#49344F] tabular-nums">
              <Users className="w-4 h-4 text-[#49344F]/70" aria-hidden="true" />
              <span>
                {activity.spotsTaken}/{activity.spotsTotal} going
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-[#FFFDF9] border-t border-[#49344F]/10 flex items-center justify-between gap-4 shrink-0">
          <div className="text-sm font-bold tabular-nums">
            <div className={isFull ? 'text-[#C22358]' : 'text-[#49344F]'}>
              {isFull ? 'No spots left' : `${spotsLeft} ${spotsLeft === 1 ? 'spot' : 'spots'} left`}
            </div>
            <div className="text-xs font-medium text-[#49344F]/65">Free to RSVP</div>
          </div>

          <button
            type="button"
            disabled={isFull}
            onClick={() => onToggleJoin(activity.id)}
            className={`min-h-[46px] px-6 py-2.5 rounded-2xl font-display font-bold text-base border-2 border-[#49344F] transition-all duration-150 flex items-center gap-2 whitespace-nowrap ${
              isJoined
                ? 'bg-[#4CC9B0] text-[#49344F] retro-shadow-sm'
                : isFull
                  ? 'bg-[#FFF1D6] text-[#49344F]/45 border-[#49344F]/25 cursor-not-allowed'
                  : 'bg-[#FF4F87] text-white retro-shadow-sm hover:-translate-y-0.5 active:translate-y-0'
            }`}
          >
            {isJoined ? (
              <>
                <Check className="w-5 h-5 stroke-[2.75]" aria-hidden="true" />
                <span>You're going!</span>
              </>
            ) : isFull ? (
              <span>Spotlist full</span>
            ) : (
              <span>Count me in</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
