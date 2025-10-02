import React, { useState } from 'react';
import { Edit, Calendar, Eye, ThumbsUp, Share2 } from 'lucide-react';
import PlatformBadge from './PlatformBadge.jsx';
import Button from './Button.jsx';
import { useAppStore } from '../store/AppStore.js';

const ContentCard = ({ derivative, variant = 'default' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(derivative.editedText || derivative.generatedText);
  const { editDerivative, scheduleDerivative } = useAppStore();

  const handleSaveEdit = () => {
    editDerivative(derivative.id, editText);
    setIsEditing(false);
  };

  const handleSchedule = () => {
    const scheduledTime = new Date(Date.now() + Math.random() * 24 * 60 * 60 * 1000); // Random time in next 24h
    scheduleDerivative(derivative.id, scheduledTime.toISOString());
  };

  const displayText = derivative.editedText || derivative.generatedText;
  const previewText = variant === 'default' 
    ? displayText.substring(0, 100) + (displayText.length > 100 ? '...' : '')
    : displayText;

  return (
    <div className="bg-surface border border-border rounded-lg p-4 hover:shadow-cardHover transition-all duration-150 animate-slide-up">
      <div className="flex items-start justify-between mb-3">
        <PlatformBadge platform={derivative.platform} />
        <div className="flex items-center space-x-2">
          {derivative.status === 'scheduled' && (
            <span className="text-xs text-success bg-success/10 px-2 py-1 rounded-full">
              Scheduled
            </span>
          )}
          {derivative.status === 'published' && (
            <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full">
              Published
            </span>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full h-32 bg-bg border border-border rounded-md p-3 text-text resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Edit your content..."
          />
          <div className="flex space-x-2">
            <Button size="sm" onClick={handleSaveEdit}>
              Save
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-text leading-relaxed mb-4 whitespace-pre-wrap">
            {previewText}
          </p>

          {variant === 'expanded' && derivative.status === 'published' && (
            <div className="flex items-center space-x-4 mb-4 text-textMuted text-sm">
              <div className="flex items-center space-x-1">
                <Eye size={14} />
                <span>{Math.floor(Math.random() * 5000) + 100}</span>
              </div>
              <div className="flex items-center space-x-1">
                <ThumbsUp size={14} />
                <span>{Math.floor(Math.random() * 500) + 10}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Share2 size={14} />
                <span>{Math.floor(Math.random() * 100) + 5}</span>
              </div>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Button 
              size="sm" 
              variant="ghost" 
              onClick={() => setIsEditing(true)}
              className="flex items-center space-x-1"
            >
              <Edit size={14} />
              <span>Edit</span>
            </Button>
            
            {derivative.status === 'draft' && (
              <Button 
                size="sm" 
                variant="secondary"
                onClick={handleSchedule}
                className="flex items-center space-x-1"
              >
                <Calendar size={14} />
                <span>Schedule</span>
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ContentCard;