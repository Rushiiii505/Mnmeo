/**
 * SuperMemo-2 (SM-2) Spaced Repetition Engine
 * Calculates item review intervals, repetition counts, and ease factors based on user recall grade (0-5).
 * 
 * Grades:
 * 0 - Again (Complete blackout / incorrect)
 * 3 - Hard (Correct response recalled with significant effort)
 * 4 - Good (Correct response recalled after hesitation)
 * 5 - Easy (Perfect immediate recall)
 */

export const MASTERY_TIERS = {
  NOVICE: { label: 'Novice', emoji: '🐣', color: 'bg-amber-400 text-black', border: 'border-amber-500' },
  LEARNER: { label: 'Learner', emoji: '🌿', color: 'bg-lime-400 text-black', border: 'border-lime-500' },
  SCHOLAR: { label: 'Scholar', emoji: '🧠', color: 'bg-sky-400 text-black', border: 'border-sky-500' },
  MASTER: { label: 'Master', emoji: '👑', color: 'bg-fuchsia-400 text-black', border: 'border-fuchsia-500' }
};

/**
 * Calculates SM-2 update for a flashcard given user feedback grade (0-5)
 * @param {Object} currentSrs Existing SRS metadata for the card
 * @param {number} grade Recall quality grade (0, 3, 4, or 5)
 * @returns {Object} Updated SRS metadata object
 */
export function calculateSM2(currentSrs = {}, grade) {
  const repetitions = currentSrs.repetitions || 0;
  const easeFactor = currentSrs.easeFactor || 2.5;
  const interval = currentSrs.interval || 0;

  let newRepetitions = repetitions;
  let newInterval = interval;
  let newEaseFactor = easeFactor;

  // Calculate new Ease Factor (EF)
  // EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  newEaseFactor = easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  if (newEaseFactor < 1.3) {
    newEaseFactor = 1.3;
  }
  newEaseFactor = Math.round(newEaseFactor * 100) / 100;

  // Grade < 3 means user failed recall
  if (grade < 3) {
    newRepetitions = 0;
    newInterval = 1; // Review again tomorrow
  } else {
    // Grade >= 3 means successful recall
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * newEaseFactor);
    }
    newRepetitions = repetitions + 1;
  }

  // Calculate due date (in milliseconds)
  const now = new Date();
  const dueDateObj = new Date(now.getTime() + newInterval * 24 * 60 * 60 * 1000);

  // Assign Mastery Tier based on repetitions & ease factor
  let tierKey = 'NOVICE';
  if (newRepetitions >= 6 && newEaseFactor >= 2.2) {
    tierKey = 'MASTER';
  } else if (newRepetitions >= 4) {
    tierKey = 'SCHOLAR';
  } else if (newRepetitions >= 2) {
    tierKey = 'LEARNER';
  }

  return {
    repetitions: newRepetitions,
    interval: newInterval,
    easeFactor: newEaseFactor,
    lastReviewed: now.toISOString(),
    dueDate: dueDateObj.toISOString(),
    tier: tierKey
  };
}

/**
 * Filter cards that are due for review (dueDate is past or due today)
 * @param {Array} cards Array of flashcard objects
 * @returns {Array} Cards due for review
 */
export function getDueCards(cards = []) {
  const now = new Date();
  return cards.filter(card => {
    if (!card.srs || !card.srs.dueDate) return true; // New cards are due immediately
    return new Date(card.srs.dueDate) <= now;
  });
}

/**
 * Returns breakdown statistics across mastery tiers
 * @param {Array} cards 
 */
export function getMasteryStats(cards = []) {
  const stats = {
    NOVICE: 0,
    LEARNER: 0,
    SCHOLAR: 0,
    MASTER: 0,
    TOTAL: cards.length
  };

  cards.forEach(card => {
    const tier = card.srs?.tier || 'NOVICE';
    if (stats[tier] !== undefined) {
      stats[tier]++;
    } else {
      stats.NOVICE++;
    }
  });

  return stats;
}
