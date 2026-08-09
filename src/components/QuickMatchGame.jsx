import React, { useState, useEffect } from 'react';
import { Sparkles, Trophy, Clock, CheckCircle2, RefreshCw, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/SoundEngine';

export function QuickMatchGame({ cards, onComplete, onAddXP }) {
  const [tiles, setTiles] = useState([]);
  const [selectedTile, setSelectedTile] = useState(null);
  const [matchedIds, setMatchedIds] = useState(new Set());
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [isGameOver, setIsGameOver] = useState(false);

  // Initialize game tiles (pick 6 random cards)
  useEffect(() => {
    if (!cards || cards.length === 0) return;

    // Shuffle and pick up to 6 cards
    const sampleCards = [...cards].sort(() => 0.5 - Math.random()).slice(0, 6);
    
    const tileList = [];
    sampleCards.forEach(c => {
      // Word Tile
      tileList.push({
        id: `word-${c.id}`,
        cardId: c.id,
        text: c.word,
        type: 'word',
        emoji: c.emoji
      });
      // Definition Tile
      tileList.push({
        id: `def-${c.id}`,
        cardId: c.id,
        text: c.definition,
        type: 'def'
      });
    });

    // Shuffle tiles
    setTiles(tileList.sort(() => 0.5 - Math.random()));
    setMatchedIds(new Set());
    setScore(0);
    setTimeLeft(45);
    setIsGameOver(false);
  }, [cards]);

  // Timer Countdown
  useEffect(() => {
    if (isGameOver || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsGameOver(true);
          soundEngine.playStreak();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isGameOver]);

  const handleTileClick = (tile) => {
    if (isGameOver || matchedIds.has(tile.cardId)) return;

    soundEngine.playFlip();

    // First tile selection
    if (!selectedTile) {
      setSelectedTile(tile);
      return;
    }

    // Clicked same tile again
    if (selectedTile.id === tile.id) {
      setSelectedTile(null);
      return;
    }

    // Match Check! (Same cardId, but different types word/def)
    if (selectedTile.cardId === tile.cardId && selectedTile.type !== tile.type) {
      // Correct Match!
      soundEngine.playCorrect();
      const newMatched = new Set(matchedIds);
      newMatched.add(tile.cardId);
      setMatchedIds(newMatched);
      setScore(prev => prev + 100 + timeLeft * 2);
      setSelectedTile(null);

      // Check if all 6 matched!
      if (newMatched.size === Math.min(6, cards.length)) {
        setIsGameOver(true);
        soundEngine.playStreak();
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        onAddXP(50); // XP Bonus for clearing match!
      }
    } else {
      // Incorrect Match
      soundEngine.playIncorrect();
      setSelectedTile(tile); // Switch selection to new tile
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-4 bg-slate-900 border-4 border-black rounded-3xl p-6 shadow-neo-xl">
      
      {/* Top Header */}
      <div className="flex justify-between items-center bg-slate-800 p-4 rounded-2xl border-3 border-black mb-6">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-400 fill-yellow-400 animate-bounce" />
          <div>
            <h2 className="font-display text-xl font-black text-white m-0">QUICK MATCH CHALLENGE</h2>
            <p className="text-xs text-slate-300 font-bold">Tap matching word & definition pairs!</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-pink-500 text-black px-3 py-1.5 rounded-xl border-2 border-black font-black text-sm shadow-neo-sm">
            <Clock className="w-4 h-4" />
            <span>{timeLeft}s</span>
          </div>

          <div className="bg-yellow-400 text-black px-3 py-1.5 rounded-xl border-2 border-black font-black text-sm shadow-neo-sm">
            SCORE: {score}
          </div>
        </div>
      </div>

      {/* Game Complete Modal / State */}
      {isGameOver ? (
        <div className="text-center py-10 bg-slate-800 rounded-2xl border-3 border-black p-8 shadow-neo">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-3 animate-bounce" />
          <h3 className="font-display text-3xl font-black text-white mb-2">CHALLENGE COMPLETE!</h3>
          <p className="text-lg text-slate-200 font-bold mb-4">
            You matched {matchedIds.size} pairs and earned <span className="text-yellow-400 font-black">{score} PTS (+50 XP)</span>!
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => {
                const sampleCards = [...cards].sort(() => 0.5 - Math.random()).slice(0, 6);
                const tileList = [];
                sampleCards.forEach(c => {
                  tileList.push({ id: `word-${c.id}`, cardId: c.id, text: c.word, type: 'word', emoji: c.emoji });
                  tileList.push({ id: `def-${c.id}`, cardId: c.id, text: c.definition, type: 'def' });
                });
                setTiles(tileList.sort(() => 0.5 - Math.random()));
                setMatchedIds(new Set());
                setScore(0);
                setTimeLeft(45);
                setIsGameOver(false);
              }}
              className="btn-neo bg-yellow-400 text-black px-5 py-3 rounded-2xl font-black flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              <span>PLAY AGAIN</span>
            </button>

            <button
              onClick={onComplete}
              className="btn-neo bg-lime-400 text-black px-5 py-3 rounded-2xl font-black"
            >
              FINISH SESSION
            </button>
          </div>
        </div>
      ) : (
        /* Match Cards Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {tiles.map((tile) => {
            const isMatched = matchedIds.has(tile.cardId);
            const isSelected = selectedTile?.id === tile.id;

            if (isMatched) {
              return (
                <div 
                  key={tile.id}
                  className="bg-emerald-950/40 border-2 border-emerald-500/50 rounded-2xl p-4 min-h-[90px] flex items-center justify-center text-center opacity-40 select-none"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
              );
            }

            return (
              <button
                key={tile.id}
                onClick={() => handleTileClick(tile)}
                className={`card-neo rounded-2xl p-3.5 min-h-[95px] flex flex-col items-center justify-center text-center transition-all cursor-pointer font-bold ${
                  isSelected 
                    ? 'bg-yellow-400 text-black translate-x-1 translate-y-1 shadow-none border-4 border-black scale-105' 
                    : tile.type === 'word' 
                      ? 'bg-sky-400 text-black hover:bg-sky-300' 
                      : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
                }`}
              >
                {tile.type === 'word' ? (
                  <>
                    <span className="text-xl mb-1">{tile.emoji}</span>
                    <span className="font-display font-black text-lg leading-tight">{tile.text}</span>
                  </>
                ) : (
                  <span className="text-xs leading-snug font-semibold line-clamp-3">{tile.text}</span>
                )}
              </button>
            );
          })}
        </div>
      )}

    </div>
  );
}
