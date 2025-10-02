// Core data types for Resonance

export const SubscriptionTier = {
  FREE: 'free',
  PRO: 'pro',
  CREATOR_STUDIO: 'creator_studio'
};

export const SourceType = {
  YOUTUBE: 'youtube',
  VIDEO_UPLOAD: 'video_upload',
  BLOG_TEXT: 'blog_text'
};

export const Platform = {
  TWITTER: 'twitter',
  TIKTOK: 'tiktok',
  LINKEDIN: 'linkedin',
  INSTAGRAM: 'instagram'
};

export const DerivativeStatus = {
  DRAFT: 'draft',
  SCHEDULED: 'scheduled',
  PUBLISHED: 'published'
};

export const VoiceProfile = {
  tone: 'casual', // casual | professional | conversational
  emojiUsage: 'medium', // low | medium | high
  humorLevel: 3, // 1-5 scale
  industry: 'tech', // tech | business | lifestyle | education
  targetAudience: 'professionals' // general | professionals | entrepreneurs | creators
};