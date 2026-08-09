import React from 'react';
import { 
  Flame, 
  Zap, 
  Volume2, 
  VolumeX, 
  Bell, 
  PlusCircle, 
  BarChart3, 
  Download, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';

export function DuoStreakTracker({ 
  userState, 
  onToggleSound, 
  onOpenAddModal, 
  onOpenImportModal, 
  onOpenAnalytics,
  onOpenNotifications,
  activeView,
  setActiveView 
}) {
  const { streakCount, xp, level, dailyGoal, reviewedTodayCount, soundEnabled, streakFrozen } = userState;
  
  // Calculate daily goal percentage
  const goalPercent = Math.min(100, Math.round((reviewedTodayCount / dailyGoal) * 100));

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b-4 border-black px-4 py-3 shadow-neo mb-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <button 
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <div className="bg-yellow-400 border-3 border-black p-2 rounded-xl shadow-neo group-hover:rotate-6 transition-transform">
              <Sparkles className="w-6 h-6 text-black fill-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-black tracking-wider text-white uppercase m-0 leading-none">
                  MNMEO
                </h1>
                <span className="bg-pink-500 text-black font-black text-xs px-2 py-0.5 rounded-full border-2 border-black uppercase tracking-widest shadow-neo-sm animate-sticker">
                  POP SM-2
                </span>
              </div>
              <p className="text-xs text-slate-300 font-bold tracking-wide mt-1">
                NEO-BRUTALIST VOCAB BUILDER
              </p>
            </div>
          </button>

          {/* Quick View Toggle Buttons for Mobile */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setActiveView(activeView === 'analytics' ? 'home' : 'analytics')}
              className="bg-sky-400 border-2 border-black p-2 rounded-xl text-black font-bold shadow-neo active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              title="Analytics"
            >
              <BarChart3 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Duolingo-Inspired Gamification Widgets */}
        <div className="flex items-center flex-wrap gap-2 md:gap-3 w-full md:w-auto justify-center">
          
          {/* Daily Streak Counter Widget */}
          <div 
            className="bg-amber-400 border-3 border-black px-3 py-1.5 rounded-xl shadow-neo flex items-center gap-2 cursor-default"
            title={streakFrozen ? "Streak Freeze Active!" : "Keep learning daily to maintain streak!"}
          >
            <Flame className="w-5 h-5 text-orange-600 fill-orange-500 animate-bounce" />
            <div>
              <div className="text-xs font-black uppercase leading-none text-black">STREAK</div>
              <div className="font-display font-black text-lg text-black leading-none flex items-center gap-1">
                {streakCount} {streakCount === 1 ? 'DAY' : 'DAYS'}
                {streakFrozen && (
                  <ShieldAlert className="w-4 h-4 text-blue-800 inline" title="Streak Freeze Active" />
                )}
              </div>
            </div>
          </div>

          {/* XP & Level Widget */}
          <div className="bg-pink-400 border-3 border-black px-3 py-1.5 rounded-xl shadow-neo flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-300 fill-yellow-400" />
            <div>
              <div className="text-xs font-black uppercase leading-none text-black">LEVEL {level}</div>
              <div className="font-display font-black text-lg text-black leading-none">
                {xp} <span className="text-xs">XP</span>
              </div>
            </div>
          </div>

          {/* Daily Goal Meter */}
          <div className="bg-slate-800 border-3 border-black px-3 py-1.5 rounded-xl shadow-neo flex-1 min-w-[150px] max-w-[220px]">
            <div className="flex justify-between items-center text-xs font-black text-slate-200 mb-1">
              <span>GOAL</span>
              <span className="text-lime-400">{reviewedTodayCount}/{dailyGoal} WORDS</span>
            </div>
            <div className="w-full bg-slate-900 border-2 border-black h-3.5 rounded-full overflow-hidden p-0.5">
              <div 
                className="bg-lime-400 h-full rounded-full transition-all duration-500 border border-black"
                style={{ width: `${goalPercent}%` }}
              />
            </div>
          </div>

        </div>

        {/* Header Control Buttons */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          
          {/* Audio Sound FX Toggle */}
          <button
            onClick={onToggleSound}
            className={`btn-neo p-2.5 rounded-xl text-black ${
              soundEnabled ? 'bg-lime-400' : 'bg-slate-500 text-slate-200'
            }`}
            title={soundEnabled ? "Mute Sound Effects" : "Enable Sound Effects"}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {/* Daily Reminder Notifications Button */}
          <button
            onClick={onOpenNotifications}
            className="btn-neo bg-sky-400 p-2.5 rounded-xl text-black"
            title="Daily Study Reminders"
          >
            <Bell className="w-5 h-5" />
          </button>

          {/* Analytics Dashboard Button */}
          <button
            onClick={() => setActiveView(activeView === 'analytics' ? 'home' : 'analytics')}
            className={`btn-neo p-2.5 rounded-xl text-black ${
              activeView === 'analytics' ? 'bg-pink-500' : 'bg-purple-400'
            }`}
            title="Analytics Dashboard"
          >
            <BarChart3 className="w-5 h-5" />
          </button>

          {/* Pack Import / Export Button */}
          <button
            onClick={onOpenImportModal}
            className="btn-neo bg-yellow-400 p-2.5 rounded-xl text-black"
            title="Import/Export Word Packs"
          >
            <Download className="w-5 h-5" />
          </button>

          {/* Add New Word Card Button */}
          <button
            onClick={onOpenAddModal}
            className="btn-neo bg-emerald-400 px-3 py-2 rounded-xl text-black flex items-center gap-1.5 font-black text-sm"
          >
            <PlusCircle className="w-5 h-5" />
            <span className="hidden sm:inline">ADD WORD</span>
          </button>

        </div>

      </div>
    </header>
  );
}
