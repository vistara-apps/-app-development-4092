import React from 'react';
import { Zap, User, Calendar, BarChart3, Settings } from 'lucide-react';
import { useAppStore } from '../store/AppStore.js';
import { SubscriptionTier } from '../types.js';

const AppShell = ({ children, variant = 'default' }) => {
  const { user } = useAppStore();

  if (variant === 'fullWidth') {
    return (
      <div className="min-h-screen bg-bg">
        <header className="bg-surface border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-semibold text-text">Resonance</h1>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-sm text-textMuted">
                  {user.subscriptionTier === SubscriptionTier.FREE ? (
                    <span>
                      {user.repurposeSessionsUsed}/{user.repurposeSessionsLimit} sessions used
                    </span>
                  ) : (
                    <span className="text-success">Pro Account</span>
                  )}
                </div>
                <button className="p-2 text-textMuted hover:text-text transition-colors">
                  <User size={20} />
                </button>
              </div>
            </div>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-border">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-semibold text-text">Resonance</h1>
          </div>

          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 p-3 text-text bg-primary/10 rounded-lg">
              <Zap size={20} />
              <span>Dashboard</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 text-textMuted hover:text-text hover:bg-surfaceHover rounded-lg transition-colors">
              <Calendar size={20} />
              <span>Calendar</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 text-textMuted hover:text-text hover:bg-surfaceHover rounded-lg transition-colors">
              <BarChart3 size={20} />
              <span>Analytics</span>
            </a>
            <a href="#" className="flex items-center space-x-3 p-3 text-textMuted hover:text-text hover:bg-surfaceHover rounded-lg transition-colors">
              <Settings size={20} />
              <span>Settings</span>
            </a>
          </nav>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-bg border border-border rounded-lg p-4">
            <div className="text-sm text-textMuted mb-2">
              {user.subscriptionTier === SubscriptionTier.FREE ? 'Free Plan' : 'Pro Plan'}
            </div>
            {user.subscriptionTier === SubscriptionTier.FREE && (
              <>
                <div className="text-xs text-textMuted mb-3">
                  {user.repurposeSessionsUsed}/{user.repurposeSessionsLimit} sessions used
                </div>
                <button className="w-full bg-primary hover:bg-primaryHover text-white text-sm py-2 px-3 rounded-md transition-colors">
                  Upgrade to Pro
                </button>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-surface border-b border-border">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-text">Dashboard</h2>
                <p className="text-textMuted mt-1">Transform your content into platform-optimized posts</p>
              </div>
              <button className="p-2 text-textMuted hover:text-text transition-colors">
                <User size={20} />
              </button>
            </div>
          </div>
        </header>
        
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AppShell;