import React from 'react';
import { 
  BarChart3, 
  Award, 
  Flame, 
  Zap, 
  Calendar, 
  Brain, 
  RefreshCw, 
  Download, 
  TrendingUp,
  Clock,
  Layers
} from 'lucide-react';
import { getMasteryStats, getDueCards, MASTERY_TIERS } from '../utils/SpacedRepetitionEngine';

export function AnalyticsChartDashboard({ cards, userState, onResetProgress, onExportAll }) {
  const masteryStats = getMasteryStats(cards);
  const dueCards = getDueCards(cards);

  // Generate last 7 days date strings and activity counts
  const last7Days = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const count = userState.weeklyHistory?.[dateStr] || 0;
    last7Days.push({ dateStr, dayName, count });
  }

  // Max count for scaling 7-day chart
  const maxDayCount = Math.max(10, ...last7Days.map(d => d.count));

  // Calculate SRS interval distribution
  const intervalCounts = {
    immediate: 0, // <= 1 day
    short: 0,     // 2-6 days
    medium: 0,    // 7-14 days
    long: 0       // 15+ days
  };

  cards.forEach(c => {
    const interval = c.srs?.interval || 0;
    if (interval <= 1) intervalCounts.immediate++;
    else if (interval <= 6) intervalCounts.short++;
    else if (interval <= 14) intervalCounts.medium++;
    else intervalCounts.long++;
  });

  return (
    <div className="w-full max-w-7xl mx-auto my-6 px-4">
      
      {/* Header */}
      <div className="bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo-lg mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-purple-400 border-3 border-black p-3.5 rounded-2xl shadow-neo">
            <BarChart3 className="w-8 h-8 text-black" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-black text-white m-0">PROGRESS & ANALYTICS</h2>
            <p className="text-sm text-slate-300 font-bold">Track your vocabulary mastery, SRS intervals, and daily activity</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onExportAll}
            className="btn-neo bg-yellow-400 text-black px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>EXPORT ALL CARDS</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Top Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        
        {/* Total Cards */}
        <div className="bg-slate-900 border-4 border-black rounded-3xl p-5 shadow-neo">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-black uppercase text-slate-400">TOTAL VOCAB</span>
            <Layers className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="font-display font-black text-3xl text-white">{cards.length}</div>
          <div className="text-xs text-slate-400 font-bold mt-1">Cards in library</div>
        </div>

        {/* Mastered Words */}
        <div className="bg-slate-900 border-4 border-black rounded-3xl p-5 shadow-neo">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-black uppercase text-slate-400">MASTERED</span>
            <Award className="w-5 h-5 text-fuchsia-400" />
          </div>
          <div className="font-display font-black text-3xl text-fuchsia-400">
            {masteryStats.SCHOLAR + masteryStats.MASTER}
          </div>
          <div className="text-xs text-slate-400 font-bold mt-1">Scholar & Master cards</div>
        </div>

        {/* Due Today */}
        <div className="bg-slate-900 border-4 border-black rounded-3xl p-5 shadow-neo">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-black uppercase text-slate-400">DUE TODAY</span>
            <Clock className="w-5 h-5 text-rose-400" />
          </div>
          <div className="font-display font-black text-3xl text-rose-400">{dueCards.length}</div>
          <div className="text-xs text-slate-400 font-bold mt-1">Pending SM-2 reviews</div>
        </div>

        {/* Total XP */}
        <div className="bg-slate-900 border-4 border-black rounded-3xl p-5 shadow-neo">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-black uppercase text-slate-400">LIFETIME XP</span>
            <Zap className="w-5 h-5 text-yellow-300" />
          </div>
          <div className="font-display font-black text-3xl text-yellow-300">{userState.xp}</div>
          <div className="text-xs text-slate-400 font-bold mt-1">Level {userState.level} Scholar</div>
        </div>

      </div>


      {/* Charts Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* 7-Day Activity Bar Chart */}
        <div className="bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-sky-400" />
            <h3 className="font-display text-xl font-black text-white m-0">7-DAY REVIEW ACTIVITY</h3>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b-2 border-slate-800">
            {last7Days.map((day, idx) => {
              const heightPercent = Math.min(100, Math.round((day.count / maxDayCount) * 100));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-xs font-black text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {day.count}
                  </span>
                  
                  <div 
                    className="w-full bg-sky-400 border-2 border-black rounded-t-xl transition-all duration-500 hover:bg-pink-400 shadow-neo-sm"
                    style={{ height: `${Math.max(12, heightPercent)}%` }}
                  />

                  <span className="text-xs font-bold text-slate-400 uppercase">{day.dayName}</span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between text-xs text-slate-400 font-bold mt-3">
            <span>Weekly Target: 70 Reviews</span>
            <span className="text-lime-400 font-black">
              Total this week: {last7Days.reduce((acc, d) => acc + d.count, 0)} cards
            </span>
          </div>
        </div>


        {/* Mastery Tiers Distribution */}
        <div className="bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo">
          <div className="flex items-center gap-2 mb-6">
            <Brain className="w-5 h-5 text-pink-400" />
            <h3 className="font-display text-xl font-black text-white m-0">MASTERY LEVEL DISTRIBUTION</h3>
          </div>

          <div className="space-y-4">
            {Object.keys(MASTERY_TIERS).map((tierKey) => {
              const tierInfo = MASTERY_TIERS[tierKey];
              const count = masteryStats[tierKey] || 0;
              const percent = cards.length ? Math.round((count / cards.length) * 100) : 0;

              return (
                <div key={tierKey} className="bg-slate-800 border-2 border-black rounded-2xl p-3">
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{tierInfo.emoji}</span>
                      <span className="font-black text-sm text-white">{tierInfo.label}</span>
                    </div>
                    <span className="font-mono text-xs font-black text-slate-300">
                      {count} cards ({percent}%)
                    </span>
                  </div>

                  <div className="w-full bg-slate-900 border border-black h-3 rounded-full overflow-hidden p-0.5">
                    <div 
                      className={`${tierInfo.color} h-full rounded-full transition-all duration-500`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>


      {/* Reset & Danger Zone */}
      <div className="bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-display font-black text-lg text-white m-0">RESET LOCAL PROGRESS</h4>
          <p className="text-xs text-slate-400 font-bold mt-0.5">
            Reset XP, daily streak, and restore initial starter pack library.
          </p>
        </div>

        <button
          onClick={() => {
            if (window.confirm("Are you sure you want to reset your progress and restore starter packs?")) {
              onResetProgress();
            }
          }}
          className="btn-neo bg-rose-500 hover:bg-rose-400 text-black px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>RESET TO DEFAULT</span>
        </button>
      </div>

    </div>
  );
}
