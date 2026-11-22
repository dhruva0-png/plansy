import React from 'react';

export const StarDoodle: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-5 h-5',
  color = '#FFB52E',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 2.5L19.1 12.1L29.5 14.2L20.3 19.3L21.9 29.5L16 22.7L10.1 29.5L11.7 19.3L2.5 14.2L12.9 12.1L16 2.5Z"
      fill={color}
      stroke="#49344F"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkDoodle: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-6 h-6',
  color = '#FF4F87',
}) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    <path
      d="M18 4C18.5 11.5 21.5 16.5 32 18C21.5 19.5 18.5 24.5 18 32C17.5 24.5 14.5 19.5 4 18C14.5 16.5 17.5 11.5 18 4Z"
      fill={color}
      stroke="#49344F"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const SquiggleUnderline: React.FC<{ className?: string }> = ({
  className = 'w-36 h-3',
}) => (
  <svg
    viewBox="0 0 160 14"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M3 8.5C18 2.5 31 12 46 6.5C61 1 74 12 89 6.5C104 1 118 11.5 133 6C143 2.5 151 5.5 157 8"
      stroke="#FFB52E"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);

export const LoopArrowDoodle: React.FC<{ className?: string }> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
    <path
      d="M6 12C14 6 24 9 23 18C22 25 14 25 14 19C14 13 24 12 31 24"
      stroke="#4CC9B0"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M25 24L32 26L33 19"
      stroke="#4CC9B0"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
