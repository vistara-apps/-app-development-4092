import React from 'react';
import { Platform } from '../types.js';

const PlatformBadge = ({ platform, size = 'md' }) => {
  const configs = {
    [Platform.TWITTER]: {
      name: 'Twitter',
      color: 'bg-blue-500',
      icon: '🐦'
    },
    [Platform.TIKTOK]: {
      name: 'TikTok',
      color: 'bg-pink-500',
      icon: '🎵'
    },
    [Platform.LINKEDIN]: {
      name: 'LinkedIn',
      color: 'bg-blue-600',
      icon: '💼'
    },
    [Platform.INSTAGRAM]: {
      name: 'Instagram',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      icon: '📸'
    }
  };

  const config = configs[platform];
  if (!config) return null;

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <span className={`inline-flex items-center rounded-full text-white font-medium ${config.color} ${sizeClasses[size]}`}>
      <span className="mr-1.5">{config.icon}</span>
      {config.name}
    </span>
  );
};

export default PlatformBadge;