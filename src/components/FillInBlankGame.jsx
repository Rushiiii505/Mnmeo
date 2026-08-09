import React, { useState, useEffect } from 'react';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/SoundEngine';

export function FillInBlankGame({ cards, onGrade, onNextSession, onAddXP }) {
  const [validCards, setValidCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  // Filter cards with valid example sentences
  useEffect(() => {
    const withExamples = cards.filter(c => c.example && c.example.trim().length > 0);
    const shuffled = [...withExamples].sort(() => 0.5 - Math.random());
    setValidCards(shuffled);
    setCurrentIndex(0);
    setScore(0);
  }, [cards]);

  const currentCard = validCards[currentIndex];

  // Generate 4 multiple choice options when card changes
  useEffect(() => {
    if (!currentCard) return;

    // Get 3 distractors from all cards
    const distractors = cards
      .filter(c => c.id !== currentCard.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(c => c.word);

    const allOpts = [currentCard.word, ...distractors].sort(() => 0.5 - Math.random());
    setOptions(allOpts);
    setSelectedOption(null);
    setIsAnswered(false);
  }, [currentCard, cards]);

  if (!validCards.length || !currentCard) {
    return (
      <div className="max-w-xl mx-auto my-6 bg-slate-900 border-4 border-black rounded-3xl p-8 text-center shadow-neo">
        <HelpCircle className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
        <h3 className="font-display text-2xl font-black text-white mb-2">NO EXAMPLE SENTENCES AVAILABLE</h3>
        <p className="text-slate-300 font-bold mb-4">Add example sentences to your cards to unlock Fill-in-the-Blank mode!</p>
      </div>
    );
  }

  // Hide the word in the example sentence with blank line
  const regex = new RegExp(currentCard.word, 'gi');
  const sentenceWithBlank = currentCard.example.replace(regex, '________');

  const handleSelectOption = (opt) => {
    if (isAnswered) return;

    setSelectedOption(opt);
    setIsAnswered(true);

    const isCorrect = opt.toLowerCase() === currentCard.word.toLowerCase();
    if (isCorrect) {
      soundEngine.playCorrect();
      setScore(prev => prev + 1);
      onGrade(currentCard.id, 4); // Good grade
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } else {
      soundEngine.playIncorrect();
      onGrade(currentCard.id, 0); // Again grade
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < validCards.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      soundEngine.playStreak();
      onAddXP(score * 15);
      onNextSession();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-4 bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo-xl">
      
      {/* Header */}
      <div className="flex justify-between items-center bg-slate-800 p-4 rounded-2xl border-3 border-black mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-pink-400" />
          <div>
            <h2 className="font-display text-xl font-black text-white m-0">SENTENCE BUILDER</h2>
            <p className="text-xs text-slate-300 font-bold">Select the missing word to complete the sentence</p>
          </div>
        </div>

        <div className="bg-yellow-400 text-black font-black text-sm px-3 py-1.5 rounded-xl border-2 border-black shadow-neo-sm">
          {currentIndex + 1} / {validCards.length}
        </div>
      </div>

      {/* Sentence Prompt Box */}
      <div className="bg-slate-800 border-3 border-black rounded-2xl p-6 mb-6 shadow-neo">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-black uppercase text-slate-400">CONTEXTUAL SENTENCE</span>
          <button
            onClick={() => soundEngine.speak(currentCard.example)}
            className="bg-sky-400 text-black p-1.5 rounded-full border-2 border-black shadow-neo-sm"
            title="Read sentence aloud"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xl md:text-2xl font-black text-white leading-relaxed font-display">
          "{sentenceWithBlank}"
        </p>

        {currentCard.definition && (
          <div className="mt-4 pt-3 border-t border-slate-700 text-sm text-yellow-300 font-bold">
            💡 Hint (Definition): {currentCard.definition}
          </div>
        )}
      </div>

      {/* Multiple Choice Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {options.map((opt, idx) => {
          const isCorrect = opt.toLowerCase() === currentCard.word.toLowerCase();
          const isSelected = selectedOption === opt;

          let btnStyle = "bg-slate-800 text-white hover:bg-slate-700";
          if (isAnswered) {
            if (isCorrect) {
              btnStyle = "bg-lime-400 text-black border-4 border-black";
            } else if (isSelected && !isCorrect) {
              btnStyle = "bg-rose-500 text-black border-4 border-black opacity-80";
            } else {
              btnStyle = "bg-slate-800 text-slate-500 opacity-50";
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelectOption(opt)}
              disabled={isAnswered}
              className={`btn-neo p-4 rounded-2xl font-black text-lg flex items-center justify-between transition-all ${btnStyle}`}
            >
              <span>{opt}</span>

              {isAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-black shrink-0" />}
              {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-black shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      {isAnswered && (
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="btn-neo bg-yellow-400 text-black px-6 py-3 rounded-2xl font-black text-lg flex items-center gap-2"
          >
            <span>{currentIndex + 1 < validCards.length ? 'NEXT QUESTION' : 'COMPLETE SESSION'}</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      )}

    </div>
  );
}
