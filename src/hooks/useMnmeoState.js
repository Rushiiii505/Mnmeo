import { useState, useEffect } from 'react';
import { INITIAL_PACKS } from '../data/starterPacks';
import { calculateSM2 } from '../utils/SpacedRepetitionEngine';
import { soundEngine } from '../utils/SoundEngine';

const LOCAL_STORAGE_CARDS_KEY = 'mnmeo_cards_v1';
const LOCAL_STORAGE_USER_KEY = 'mnmeo_user_v1';

// Helper to format date as YYYY-MM-DD
function getTodayString() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

// Flatten initial starter packs into single array of cards with initial SRS metadata
function getInitialCards() {
  const allCards = [];
  INITIAL_PACKS.forEach(pack => {
    pack.cards.forEach(card => {
      allCards.push({
        ...card,
        category: card.category || pack.category,
        srs: card.srs || {
          repetitions: 0,
          interval: 0,
          easeFactor: 2.5,
          lastReviewed: null,
          dueDate: new Date().toISOString(), // Due immediately on onboarding
          tier: 'NOVICE'
        }
      });
    });
  });
  return allCards;
}

const DEFAULT_USER_STATE = {
  xp: 0,
  level: 1,
  streakCount: 1,
  lastActiveDate: getTodayString(),
  streakFrozen: false,
  dailyGoal: 10,
  reviewedTodayCount: 0,
  weeklyHistory: {
    [getTodayString()]: 0
  },
  soundEnabled: true,
  notificationTime: '09:00',
  notificationsEnabled: false
};

export function useMnmeoState() {
  // Load Cards from LocalStorage
  const [cards, setCards] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CARDS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed loading cards from localStorage', e);
    }
    return getInitialCards();
  });

  // Load User Stats from LocalStorage
  const [userState, setUserState] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const today = getTodayString();
        // Check streak logic
        const lastDate = parsed.lastActiveDate;
        let newStreak = parsed.streakCount || 1;
        let newReviewedToday = parsed.reviewedTodayCount || 0;

        if (lastDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];

          if (lastDate !== yesterdayStr && !parsed.streakFrozen) {
            // Missed more than 1 day and no streak freeze -> reset streak
            newStreak = 1;
          }
          newReviewedToday = 0; // Reset daily count for new day
        }

        return {
          ...DEFAULT_USER_STATE,
          ...parsed,
          streakCount: newStreak,
          reviewedTodayCount: newReviewedToday,
          lastActiveDate: today
        };
      }
    } catch (e) {
      console.error('Failed loading user state from localStorage', e);
    }
    return DEFAULT_USER_STATE;
  });

  // Sync Cards to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CARDS_KEY, JSON.stringify(cards));
    } catch (e) {
      console.error('Failed saving cards to localStorage', e);
    }
  }, [cards]);

  // Sync User State to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(userState));
    } catch (e) {
      console.error('Failed saving user state to localStorage', e);
    }
  }, [userState]);

  // Sync SoundEngine enabled state
  useEffect(() => {
    soundEngine.toggleSound(userState.soundEnabled);
  }, [userState.soundEnabled]);

  // Helper to add XP & check level up
  const addXP = (amount) => {
    setUserState(prev => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 100) + 1;
      if (newLevel > prev.level) {
        soundEngine.playStreak();
      }
      return {
        ...prev,
        xp: newXp,
        level: newLevel
      };
    });
  };

  // Record a review event (updates SM-2 metadata, daily count, weekly history, streak)
  const recordReview = (cardId, grade) => {
    const today = getTodayString();

    // 1. Calculate SM-2 update for card
    setCards(prevCards => {
      return prevCards.map(c => {
        if (c.id === cardId) {
          const newSrs = calculateSM2(c.srs, grade);
          return { ...c, srs: newSrs };
        }
        return c;
      });
    });

    // 2. Play Audio FX
    if (grade >= 3) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playIncorrect();
    }

    // 3. Update User Stats & XP
    let xpGain = 15;
    if (grade === 5) xpGain = 20;
    if (grade === 3) xpGain = 10;
    if (grade < 3) xpGain = 5;

    setUserState(prev => {
      const newReviewedToday = prev.reviewedTodayCount + 1;
      const currentDayReviews = (prev.weeklyHistory[today] || 0) + 1;
      const newWeeklyHistory = {
        ...prev.weeklyHistory,
        [today]: currentDayReviews
      };

      // Check level up
      const newXp = prev.xp + xpGain;
      const newLevel = Math.floor(newXp / 100) + 1;

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        reviewedTodayCount: newReviewedToday,
        lastActiveDate: today,
        weeklyHistory: newWeeklyHistory
      };
    });
  };

  // Card CRUD Operations
  const addCard = (newCardData) => {
    const card = {
      id: 'custom-' + Date.now(),
      word: newCardData.word,
      phonetic: newCardData.phonetic || '',
      definition: newCardData.definition,
      example: newCardData.example || '',
      synonyms: newCardData.synonyms ? newCardData.synonyms.split(',').map(s => s.trim()).filter(Boolean) : [],
      antonyms: newCardData.antonyms ? newCardData.antonyms.split(',').map(s => s.trim()).filter(Boolean) : [],
      mnemonic: newCardData.mnemonic || '',
      emoji: newCardData.emoji || '📝',
      category: newCardData.category || 'Custom Deck',
      srs: {
        repetitions: 0,
        interval: 0,
        easeFactor: 2.5,
        lastReviewed: null,
        dueDate: new Date().toISOString(),
        tier: 'NOVICE'
      }
    };

    setCards(prev => [card, ...prev]);
    addXP(10); // Reward for adding new word!
  };

  const updateCard = (cardId, updatedFields) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, ...updatedFields } : c));
  };

  const deleteCard = (cardId) => {
    setCards(prev => prev.filter(c => c.id !== cardId));
  };

  // Community JSON Pack Import
  const importJsonPack = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      const incomingCards = Array.isArray(parsed) ? parsed : (parsed.cards || []);

      if (!incomingCards.length) {
        throw new Error('No valid cards array found in JSON.');
      }

      const formatted = incomingCards.map((item, idx) => ({
        id: item.id || `imp-${Date.now()}-${idx}`,
        word: item.word || 'Untitled',
        phonetic: item.phonetic || '',
        definition: item.definition || '',
        example: item.example || '',
        synonyms: item.synonyms || [],
        antonyms: item.antonyms || [],
        mnemonic: item.mnemonic || '',
        emoji: item.emoji || '✨',
        category: item.category || parsed.category || 'Imported Pack',
        srs: item.srs || {
          repetitions: 0,
          interval: 0,
          easeFactor: 2.5,
          lastReviewed: null,
          dueDate: new Date().toISOString(),
          tier: 'NOVICE'
        }
      }));

      // Filter existing duplicates by word
      const existingWords = new Set(cards.map(c => c.word.toLowerCase()));
      const uniqueNew = formatted.filter(c => !existingWords.has(c.word.toLowerCase()));

      setCards(prev => [...uniqueNew, ...prev]);
      addXP(25); // Bonus XP for importing pack
      return { success: true, count: uniqueNew.length };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  // Community JSON Pack Export
  const exportJsonPack = (categoryName) => {
    let exportCards = cards;
    if (categoryName && categoryName !== 'ALL') {
      exportCards = cards.filter(c => c.category === categoryName);
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportCards, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `mnmeo-pack-${(categoryName || 'all').toLowerCase().replace(/\s+/g, '-')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Reset to initial state
  const resetProgress = () => {
    setCards(getInitialCards());
    setUserState({
      ...DEFAULT_USER_STATE,
      lastActiveDate: getTodayString()
    });
  };

  const toggleSound = () => {
    setUserState(prev => ({
      ...prev,
      soundEnabled: !prev.soundEnabled
    }));
  };

  const updateUserSettings = (newSettings) => {
    setUserState(prev => ({ ...prev, ...newSettings }));
  };

  return {
    cards,
    userState,
    recordReview,
    addCard,
    updateCard,
    deleteCard,
    importJsonPack,
    exportJsonPack,
    resetProgress,
    addXP,
    toggleSound,
    updateUserSettings
  };
}
