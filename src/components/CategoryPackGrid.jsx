import React from 'react';
import { 
  Brain, 
  Code, 
  Flame, 
  Zap, 
  TrendingUp, 
  FolderPlus, 
  Play, 
  Download, 
  Sparkles,
  Layers,
  Award
} from 'lucide-react';
import { getDueCards } from '../utils/SpacedRepetitionEngine';

const CATEGORY_ICONS = {
  'GRE Master': Brain,
  'Tech & Developer': Code,
  'Spanish Slang': Flame,
  'Cyberpunk Sci-Fi': Zap,
  'Business & Finance': TrendingUp
};

const CATEGORY_STYLES = {
  'GRE Master': {
    bg: 'bg-amber-400',
    border: 'border-black',
    badge: 'bg-amber-100 text-amber-900 border-amber-400'
  },
  'Tech & Developer': {
    bg: 'bg-sky-400',
    border: 'border-black',
    badge: 'bg-sky-100 text-sky-900 border-sky-400'
  },
  'Spanish Slang': {
    bg: 'bg-rose-400',
    border: 'border-black',
    badge: 'bg-rose-100 text-rose-900 border-rose-400'
  },
  'Cyberpunk Sci-Fi': {
    bg: 'bg-fuchsia-400',
    border: 'border-black',
    badge: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-400'
  },
  'Business & Finance': {
    bg: 'bg-emerald-400',
    border: 'border-black',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-400'
  }
};

export function CategoryPackGrid({ cards, onStartSession, onExportPack, onOpenImport }) {
  // Group cards by category
  const categoriesMap = {};
  cards.forEach(card => {
    const cat = card.category || 'Custom Decks';
    if (!categoriesMap[cat]) {
      categoriesMap[cat] = [];
    }
    categoriesMap[cat].push(card);
  });

  const categoryKeys = Object.keys(categoriesMap);

  // Overall due cards count
  const allDue = getDueCards(cards);

  return (
    <div className="w-full max-w-7xl mx-auto my-6 px-4">
      
      {/* Global Due Banner */}
      <div className="bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo-lg mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-400 border-3 border-black p-4 rounded-2xl shadow-neo animate-sticker">
            <Award className="w-10 h-10 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-3xl font-black text-white m-0">SPACED REPETITION QUEUE</h2>
              <span className="bg-pink-500 text-black font-black text-xs px-2.5 py-1 rounded-full border-2 border-black">
                SM-2 DUE
              </span>
            </div>
            <p className="text-slate-300 font-bold text-sm mt-1">
              You have <span className="text-yellow-400 font-black">{allDue.length} cards</span> ready for review based on memory retention intervals!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button
            onClick={() => onStartSession(allDue, 'flip')}
            disabled={allDue.length === 0}
            className="btn-neo bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-2xl font-black text-base flex items-center justify-center gap-2 flex-1 md:flex-none disabled:opacity-50"
          >
            <Play className="w-5 h-5 fill-black" />
            <span>START DUE REVIEW ({allDue.length})</span>
          </button>

          <button
            onClick={() => onStartSession(cards, 'match')}
            className="btn-neo bg-sky-400 hover:bg-sky-300 text-black px-5 py-3 rounded-2xl font-black text-base flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5 fill-black" />
            <span>QUICK MATCH</span>
          </button>

          <button
            onClick={() => onStartSession(cards, 'blank')}
            className="btn-neo bg-pink-400 hover:bg-pink-300 text-black px-5 py-3 rounded-2xl font-black text-base flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>SENTENCE BUILDER</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="font-display text-2xl font-black text-white m-0 flex items-center gap-2">
            <span>WORD PACKS & CATEGORIES</span>
            <span className="text-xs bg-slate-800 text-yellow-400 border border-slate-700 px-2.5 py-0.5 rounded-full font-mono">
              {categoryKeys.length} PACKS
            </span>
          </h2>
          <p className="text-xs text-slate-400 font-bold">Select a category deck to review or test yourself</p>
        </div>

        <button
          onClick={onOpenImport}
          className="btn-neo bg-purple-400 hover:bg-purple-300 text-black px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5"
        >
          <FolderPlus className="w-4 h-4" />
          <span>IMPORT COMMUNITY PACK</span>
        </button>
      </div>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryKeys.map((catKey) => {
          const catCards = categoriesMap[catKey];
          const catDue = getDueCards(catCards);
          const IconComponent = CATEGORY_ICONS[catKey] || Layers;
          const style = CATEGORY_STYLES[catKey] || {
            bg: 'bg-purple-400',
            border: 'border-black',
            badge: 'bg-purple-100 text-purple-900 border-purple-400'
          };

          // Calculate category mastery % (cards with tier !== NOVICE)
          const masteredCount = catCards.filter(c => c.srs?.tier && c.srs.tier !== 'NOVICE').length;
          const masteryPercent = Math.round((masteredCount / catCards.length) * 100);

          return (
            <div 
              key={catKey}
              className="card-neo-hover bg-slate-900 border-4 border-black rounded-3xl p-5 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${style.bg} border-3 border-black p-3 rounded-2xl shadow-neo-sm`}>
                      <IconComponent className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="font-display font-black text-xl text-white leading-tight m-0">{catKey}</h3>
                      <span className="text-xs text-slate-400 font-bold">{catCards.length} Words</span>
                    </div>
                  </div>

                  {catDue.length > 0 ? (
                    <span className="bg-rose-500 text-black text-xs font-black px-2.5 py-1 rounded-full border-2 border-black animate-pulse shadow-neo-sm">
                      {catDue.length} DUE
                    </span>
                  ) : (
                    <span className="bg-emerald-400 text-black text-xs font-black px-2.5 py-1 rounded-full border-2 border-black shadow-neo-sm">
                      READY
                    </span>
                  )}
                </div>

                {/* Progress Meter */}
                <div className="bg-slate-800 border-2 border-black rounded-2xl p-3 mb-4">
                  <div className="flex justify-between items-center text-xs font-black text-slate-300 mb-1">
                    <span>MASTERY LEVEL</span>
                    <span className="text-yellow-400">{masteryPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-900 border border-black h-2.5 rounded-full overflow-hidden">
                    <div 
                      className={`${style.bg} h-full rounded-full transition-all duration-300`}
                      style={{ width: `${masteryPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onStartSession(catCards, 'flip')}
                    className="btn-neo bg-yellow-400 hover:bg-yellow-300 text-black py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1"
                  >
                    <Play className="w-3.5 h-3.5 fill-black" />
                    <span>FLASHCARDS</span>
                  </button>

                  <button
                    onClick={() => onStartSession(catCards, 'match')}
                    className="btn-neo bg-sky-400 hover:bg-sky-300 text-black py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1"
                  >
                    <Zap className="w-3.5 h-3.5 fill-black" />
                    <span>MATCH</span>
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => onStartSession(catCards, 'blank')}
                    className="text-xs text-pink-400 hover:text-pink-300 font-black flex items-center gap-1 underline decoration-2 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Sentence Challenge</span>
                  </button>

                  <button
                    onClick={() => onExportPack(catKey)}
                    className="text-xs text-slate-400 hover:text-slate-200 font-bold flex items-center gap-1 cursor-pointer"
                    title="Export Category JSON Pack"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
