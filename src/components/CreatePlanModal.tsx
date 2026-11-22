import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Users, X } from 'lucide-react';
import { COVER_PRESETS } from '../data/demoActivities';
import type { Activity, MoodCategory } from '../types/plansy';

interface CreatePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePlan: (newPlan: Omit<Activity, 'id' | 'spotsTaken' | 'hostName' | 'hostInitials' | 'hostColor'>) => void;
}

const SUGGESTED_TAGS = [
  'beginner-friendly',
  'golden-hour',
  'chill-vibe',
  'bring-snacks',
  'dog-friendly',
  'zero-pressure',
];

export const CreatePlanModal: React.FC<CreatePlanModalProps> = ({
  isOpen,
  onClose,
  onCreatePlan,
}) => {
  const [title, setTitle] = useState('');
  const [mood, setMood] = useState<MoodCategory>('Sports');
  const [presetIndex, setPresetIndex] = useState(0);
  const [date, setDate] = useState('Sat, Nov 29');
  const [time, setTime] = useState('5:00 PM');
  const [location, setLocation] = useState('');
  const [neighborhood, setNeighborhood] = useState('Eastside');
  const [spotsTotal, setSpotsTotal] = useState(8);
  const [selectedTags, setSelectedTags] = useState<string[]>(['beginner-friendly', 'chill-vibe']);
  const [customTag, setCustomTag] = useState('');
  const [description, setDescription] = useState('');
  const [whatToBring, setWhatToBring] = useState('Good vibes and a water bottle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const presets = COVER_PRESETS[mood];
  const activeImage = presets[presetIndex]?.image ?? presets[0].image;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : prev.length < 4 ? [...prev, tag] : prev
    );
  };

  const handleAddCustomTag = () => {
    const cleaned = customTag
      .trim()
      .toLowerCase()
      .replace(/^#/, '')
      .replace(/[^a-z0-9-]/g, '-');
    if (cleaned && !selectedTags.includes(cleaned) && selectedTags.length < 4) {
      setSelectedTags((prev) => [...prev, cleaned]);
      setCustomTag('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Give your plan a playful title.');
      return;
    }
    if (!location.trim()) {
      setError('Add a meetup spot so people know where to go.');
      return;
    }

    onCreatePlan({
      title: title.trim(),
      mood,
      image: activeImage,
      date: date.trim() || 'This Weekend',
      time: time.trim() || '5:00 PM',
      location: location.trim(),
      neighborhood: neighborhood.trim() || 'Nearby',
      distanceMiles: 0.4,
      vibeTags: selectedTags.length > 0 ? selectedTags : ['open-invite'],
      spotsTotal,
      description:
        description.trim() ||
        'Come hang out! Everyone is welcome — just bring yourself and good energy.',
      whatToBring: whatToBring.trim() || 'Just yourself',
      isUserHost: true,
    });

    setTitle('');
    setLocation('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#49344F]/55 backdrop-blur-sm p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-plan-heading"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] bg-[#FFFDF9] rounded-t-3xl sm:rounded-3xl border-2 border-[#49344F] retro-shadow flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <span className="w-10 h-1.5 rounded-full bg-[#49344F]/20" aria-hidden="true" />
        </div>

        <div className="px-5 py-4 border-b border-[#49344F]/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#FF4F87]" aria-hidden="true" />
            <h2
              id="create-plan-heading"
              className="font-display text-xl font-extrabold text-[#49344F]"
            >
              Drop a new plan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close create plan form"
            className="w-10 h-10 rounded-full hover:bg-[#FFF1D6] flex items-center justify-center text-[#49344F]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 space-y-4">
          {error && (
            <div className="p-3 rounded-2xl bg-[#FFE0EC] border border-[#FF4F87] text-sm font-semibold text-[#9E1745]">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="plan-title" className="block text-sm font-bold text-[#49344F] mb-1.5">
              What are we doing?
            </label>
            <input
              id="plan-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Sunset Spikeball & Lemonade"
              className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium text-[#49344F] placeholder:text-[#49344F]/40"
            />
          </div>

          <div>
            <span className="block text-sm font-bold text-[#49344F] mb-1.5">Mood</span>
            <div className="grid grid-cols-3 gap-2">
              {(['Sports', 'Food', 'Outdoors'] as MoodCategory[]).map((m) => {
                const active = mood === m;
                const activeColor =
                  m === 'Sports'
                    ? 'bg-[#FF4F87] text-white'
                    : m === 'Food'
                      ? 'bg-[#FFB52E] text-[#49344F]'
                      : 'bg-[#4CC9B0] text-[#49344F]';
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMood(m);
                      setPresetIndex(0);
                    }}
                    className={`min-h-[44px] py-2 px-3 rounded-2xl font-bold text-sm border-2 border-[#49344F] transition-all duration-150 ${
                      active ? `${activeColor} retro-shadow-sm` : 'bg-white text-[#49344F]/75 hover:bg-[#FFF1D6]'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-sm font-bold text-[#49344F] mb-1.5">Cover snapshot</span>
            <div className="grid grid-cols-2 gap-2.5">
              {presets.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPresetIndex(idx)}
                  className={`relative rounded-2xl overflow-hidden border-2 text-left transition-all ${
                    presetIndex === idx
                      ? 'border-[#49344F] retro-shadow-sm'
                      : 'border-[#49344F]/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={preset.image}
                    alt={preset.label}
                    className="w-full h-20 object-cover"
                  />
                  <span className="block px-2.5 py-1.5 bg-white text-xs font-bold text-[#49344F] truncate">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="plan-date" className="block text-xs font-bold text-[#49344F] mb-1">
                Date
              </label>
              <div className="relative">
                <Calendar
                  className="w-4 h-4 text-[#49344F]/50 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="plan-date"
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-white border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium"
                />
              </div>
            </div>
            <div>
              <label htmlFor="plan-time" className="block text-xs font-bold text-[#49344F] mb-1">
                Time
              </label>
              <div className="relative">
                <Clock
                  className="w-4 h-4 text-[#49344F]/50 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="plan-time"
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-white border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="plan-location" className="block text-xs font-bold text-[#49344F] mb-1">
                Meetup spot
              </label>
              <div className="relative">
                <MapPin
                  className="w-4 h-4 text-[#C22358] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="plan-location"
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Dolores Park South Lawn"
                  className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-white border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium placeholder:text-[#49344F]/40"
                />
              </div>
            </div>
            <div>
              <label htmlFor="plan-spots" className="block text-xs font-bold text-[#49344F] mb-1">
                Total spots
              </label>
              <div className="relative">
                <Users
                  className="w-4 h-4 text-[#49344F]/50 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="plan-spots"
                  type="number"
                  min={2}
                  max={30}
                  value={spotsTotal}
                  onChange={(e) => setSpotsTotal(Math.max(2, Math.min(30, Number(e.target.value) || 2)))}
                  className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-white border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-bold tabular-nums"
                />
              </div>
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#49344F] mb-1.5">
              Vibe tags (up to 4)
            </span>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {SUGGESTED_TAGS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-[#49344F] text-[#FFF1D6] border-[#49344F]'
                        : 'bg-white text-[#49344F]/75 border-[#49344F]/20 hover:border-[#49344F]'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomTag();
                  }
                }}
                placeholder="Add custom tag..."
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-xs font-medium"
              />
              <button
                type="button"
                onClick={handleAddCustomTag}
                className="px-3 py-2 rounded-xl bg-[#FFF1D6] border border-[#49344F]/25 text-xs font-bold text-[#49344F] hover:bg-[#FFB52E]/40"
              >
                Add
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="plan-desc" className="block text-xs font-bold text-[#49344F] mb-1">
              Quick note
            </label>
            <textarea
              id="plan-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's the vibe? Beginner friendly? Any gear needed?"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#49344F]/20 focus:border-[#49344F] focus:outline-none text-sm font-medium placeholder:text-[#49344F]/40 resize-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-2xl text-sm font-bold text-[#49344F]/75 hover:text-[#49344F]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-[#FF4F87] text-white font-display font-bold text-base border-2 border-[#49344F] retro-shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-transform"
            >
              Publish plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
