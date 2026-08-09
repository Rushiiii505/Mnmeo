import React, { useState } from 'react';
import { Trophy, Sparkles, ArrowLeft, RefreshCw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FlashcardFlipper } from './FlashcardFlipper';
import { QuickMatchGame } from './QuickMatchGame';
import { FillInBlankGame } from './FillInBlankGame';
import { soundEngine } from '../utils/SoundEngine';

export function ReviewSession({ sessionCards, mode, onRecordReview, onAddXP, onFinishSession }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [sessionXpEarned, setSessionXpEarned] = useState(0);

  if (!sessionCards || sessionCards.length === 0) {
    return (
      <div className="w-full max-w-xl mx-auto my-12 bg-slate-900 border-4 border-black rounded-3xl p-8 text-center shadow-neo-lg">
        <Sparkles className="w-16 h-16 text-yellow-400 mx-auto mb-4 animate-bounce" />
        <h2 className="font-display text-3xl font-black text-white mb-2">NO CARDS DUE IN QUEUE!</h2>
        <p className="text-slate-300 font-bold mb-6">
          Great job! All memory intervals are up-to-date. You can browse category packs or add new vocabulary words.
        </p>
        <button
          onClick={onFinishSession}
          className="btn-neo bg-yellow-400 text-black px-6 py-3 rounded-2xl font-black"
        >
          RETURN TO DASHBOARD
        </button>
      </div>
    );
  }

  // Handle grading in Classic Flip mode
  const handleGradeCard = (cardId, grade) => {
    onRecordReview(cardId, grade);
    
    let xpGain = 15;
    if (grade === 5) xpGain = 20;
    if (grade === 3) xpGain = 10;
    if (grade < 3) xpGain = 5;
    setSessionXpEarned(prev => prev + xpGain);

    if (currentIndex + 1 < sessionCards.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Session finished!
      setIsCompleted(true);
      soundEngine.playStreak();
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }
  };

  const currentCard = sessionCards[currentIndex];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 my-4">
      
      {/* Session Navigation Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onFinishSession}
          className="btn-neo bg-slate-800 text-slate-200 px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>EXIT SESSION</span>
        </button>

        {!isCompleted && mode === 'flip' && (
          <div className="flex items-center gap-3">
            <div className="text-xs font-black text-slate-300">
              CARD {currentIndex + 1} OF {sessionCards.length}
            </div>
            <div className="w-36 bg-slate-800 border-2 border-black h-3 rounded-full overflow-hidden">
              <div 
                className="bg-lime-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.round(((currentIndex + 1) / sessionCards.length) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>


      {/* Session Completion Summary Screen */}
      {isCompleted ? (
        <div className="bg-slate-900 border-4 border-black rounded-3xl p-8 text-center shadow-neo-xl max-w-xl mx-auto my-6">
          <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4 animate-bounce" />
          <h2 className="font-display text-4xl font-black text-white mb-2">SESSION COMPLETED!</h2>
          <p className="text-lg text-slate-200 font-bold mb-6">
            Awesome effort! You reviewed <span className="text-lime-400 font-black">{sessionCards.length} words</span> and earned <span className="text-yellow-400 font-black">+{sessionXpEarned} XP</span>!
          </p>

          <div className="bg-slate-800 border-2 border-black rounded-2xl p-4 mb-6 shadow-neo-sm">
            <div className="flex justify-between items-center text-sm font-black text-slate-200 mb-1">
              <span>MEMORY STRENGTHENED</span>
              <span className="text-lime-400">+100% SM-2 INTERVAL BOOST</span>
            </div>
          </div>

          <button
            onClick={onFinishSession}
            className="btn-neo bg-yellow-400 text-black px-8 py-3.5 rounded-2xl font-black text-lg shadow-neo"
          >
            CONTINUE LEARNING
          </button>
        </div>
      ) : (
        /* Mode Switcher */
        <>
          {mode === 'flip' && (
            <FlashcardFlipper
              card={currentCard}
              onGrade={handleGradeCard}
              onNext={() => setCurrentIndex(prev => prev + 1)}
              isLast={currentIndex === sessionCards.length - 1}
            />
          )}

          {mode === 'match' && (
            <QuickMatchGame
              cards={sessionCards}
              onAddXP={onAddXP}
              onComplete={onFinishSession}
            />
          )}

          {mode === 'blank' && (
            <FillInBlankGame
              cards={sessionCards}
              onGrade={onRecordReview}
              onAddXP={onAddXP}
              onNextSession={onFinishSession}
            />
          )}
        </>
      )}

    </div>
  );
}
