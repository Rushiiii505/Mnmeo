import React, { useState, useEffect } from 'react';
import { Volume2, RotateCw, Lightbulb, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MASTERY_TIERS } from '../utils/SpacedRepetitionEngine';
import { soundEngine } from '../utils/SoundEngine';

export function FlashcardFlipper({ card, onGrade, onNext, isLast }) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when card changes
  useEffect(() => {
    setIsFlipped(false);
  }, [card]);

  // Keyboard shortcut listeners (Space = Flip, 1 = Again, 2 = Hard, 3 = Good, 4 = Easy)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (isFlipped) {
        if (e.key === '1') handleRating(0);
        if (e.key === '2') handleRating(3);
        if (e.key === '3') handleRating(4);
        if (e.key === '4') handleRating(5);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, card]);

  const handleFlip = () => {
    soundEngine.playFlip();
    setIsFlipped(!isFlipped);
  };

  const handleSpeak = (e) => {
    e.stopPropagation();
    soundEngine.speak(card.word);
  };

  const handleRating = (grade) => {
    onGrade(card.id, grade);
  };

  const tier = MASTERY_TIERS[card.srs?.tier] || MASTERY_TIERS.NOVICE;

  // Highlight word in example sentence
  const renderHighlightedExample = (example, word) => {
    if (!example || !word) return example;
    const regex = new RegExp(`(${word})`, 'gi');
    const parts = example.split(regex);
    return parts.map((part, i) => 
      regex.test(part) ? (
        <mark key={i} className="bg-pink-400 text-black px-1.5 py-0.5 rounded border border-black font-black">
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <div className="w-full max-w-xl mx-auto my-4 perspective-1000 select-none">
      <div 
        className={`relative w-full min-h-[460px] cursor-pointer transition-transform duration-500 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        onClick={handleFlip}
      >
        
        {/* FRONT OF CARD */}
        <div className="absolute inset-0 w-full h-full bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo-xl flex flex-col justify-between backface-hidden">
          
          {/* Card Front Top Header */}
          <div className="flex justify-between items-center">
            <span className="bg-yellow-400 text-black font-black text-xs px-3 py-1 rounded-full border-2 border-black uppercase tracking-wider shadow-neo-sm">
              {card.category || 'Vocabulary'}
            </span>

            <div className="flex items-center gap-2">
              <span className={`${tier.color} font-black text-xs px-3 py-1 rounded-full border-2 border-black flex items-center gap-1 shadow-neo-sm`}>
                <span>{tier.emoji}</span>
                <span>{tier.label}</span>
              </span>

              <button 
                onClick={handleSpeak}
                className="bg-sky-400 hover:bg-sky-300 text-black p-2 rounded-full border-2 border-black shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5"
                title="Listen to pronunciation"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Card Front Main Display */}
          <div className="text-center my-auto py-6">
            <div className="text-5xl font-black text-yellow-300 font-display mb-2 drop-shadow-[3px_3px_0px_rgba(0,0,0,1)] tracking-tight">
              {card.word}
            </div>

            {card.phonetic && (
              <div className="inline-block bg-slate-800 text-slate-300 font-mono text-lg px-4 py-1 rounded-xl border-2 border-black shadow-neo-sm mt-1">
                {card.phonetic}
              </div>
            )}

            {card.emoji && (
              <div className="text-6xl mt-6 animate-bounce">
                {card.emoji}
              </div>
            )}
          </div>

          {/* Card Front Bottom Flip Hint */}
          <div className="bg-slate-800 border-2 border-black rounded-2xl p-3 text-center flex items-center justify-center gap-2 text-slate-300 text-sm font-black shadow-neo-sm">
            <RotateCw className="w-4 h-4 text-pink-400 animate-spin" />
            <span>CLICK CARD OR PRESS <kbd className="bg-black text-yellow-400 px-2 py-0.5 rounded border border-slate-600">SPACE</kbd> TO REVEAL DEFINITION</span>
          </div>

        </div>


        {/* BACK OF CARD */}
        <div className="absolute inset-0 w-full h-full bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo-xl flex flex-col justify-between backface-hidden rotate-y-180 overflow-y-auto">
          
          <div>
            {/* Card Back Header */}
            <div className="flex justify-between items-center border-b-2 border-slate-800 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-2xl text-yellow-300">{card.word}</span>
                {card.phonetic && <span className="text-xs text-slate-400 font-mono">({card.phonetic})</span>}
              </div>

              <button 
                onClick={handleSpeak}
                className="bg-sky-400 text-black p-1.5 rounded-full border-2 border-black shadow-neo-sm"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Definition Box */}
            <div className="bg-yellow-400 text-black p-3.5 rounded-2xl border-3 border-black shadow-neo-sm mb-3">
              <div className="text-xs font-black uppercase text-yellow-950 mb-0.5">DEFINITION</div>
              <p className="font-bold text-base leading-snug">{card.definition}</p>
            </div>

            {/* Contextual Example Sentence */}
            {card.example && (
              <div className="bg-slate-800 text-slate-100 p-3 rounded-2xl border-2 border-black mb-3">
                <div className="text-xs font-black uppercase text-slate-400 mb-1">CONTEXT SENTENCE</div>
                <p className="italic text-sm">
                  "{renderHighlightedExample(card.example, card.word)}"
                </p>
              </div>
            )}

            {/* Synonyms & Antonyms */}
            {card.synonyms && card.synonyms.length > 0 && (
              <div className="mb-3">
                <div className="text-xs font-black text-slate-400 uppercase mb-1">SYNONYMS</div>
                <div className="flex flex-wrap gap-1.5">
                  {card.synonyms.map((syn, idx) => (
                    <span key={idx} className="bg-emerald-400 text-black text-xs font-extrabold px-2.5 py-0.5 rounded-lg border border-black shadow-neo-sm">
                      {syn}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Mnemonic Memory Visual Tip */}
            {card.mnemonic && (
              <div className="bg-pink-500 text-black p-3 rounded-2xl border-3 border-black shadow-neo-sm flex items-start gap-2 mb-2">
                <Lightbulb className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black uppercase text-black">MNEMONIC MEMORY TIP</div>
                  <p className="text-xs font-bold leading-tight">{card.mnemonic}</p>
                </div>
              </div>
            )}

          </div>

          {/* SM-2 Recall Ease Grading Buttons */}
          <div className="pt-2 border-t-2 border-slate-800" onClick={e => e.stopPropagation()}>
            <div className="text-center text-xs font-black text-slate-400 uppercase mb-2">
              HOW WELL DID YOU RECALL THIS WORD?
            </div>

            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => handleRating(0)}
                className="btn-neo bg-rose-500 hover:bg-rose-400 text-black py-2 rounded-xl text-center"
              >
                <div className="text-xs font-black">AGAIN</div>
                <div className="text-[10px] font-mono opacity-80">[1] Reset</div>
              </button>

              <button
                onClick={() => handleRating(3)}
                className="btn-neo bg-amber-400 hover:bg-amber-300 text-black py-2 rounded-xl text-center"
              >
                <div className="text-xs font-black">HARD</div>
                <div className="text-[10px] font-mono opacity-80">[2] Hard</div>
              </button>

              <button
                onClick={() => handleRating(4)}
                className="btn-neo bg-lime-400 hover:bg-lime-300 text-black py-2 rounded-xl text-center"
              >
                <div className="text-xs font-black">GOOD</div>
                <div className="text-[10px] font-mono opacity-80">[3] Good</div>
              </button>

              <button
                onClick={() => handleRating(5)}
                className="btn-neo bg-sky-400 hover:bg-sky-300 text-black py-2 rounded-xl text-center"
              >
                <div className="text-xs font-black">EASY</div>
                <div className="text-[10px] font-mono opacity-80">[4] Easy</div>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
