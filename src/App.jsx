import React, { useState } from 'react';
import { useMnmeoState } from './hooks/useMnmeoState';
import { DuoStreakTracker } from './components/DuoStreakTracker';
import { CategoryPackGrid } from './components/CategoryPackGrid';
import { ReviewSession } from './components/ReviewSession';
import { AnalyticsChartDashboard } from './components/AnalyticsChartDashboard';
import { ToastNotificationSystem } from './components/ToastNotificationSystem';
import { CardManagerModal } from './components/CardManagerModal';
import { soundEngine } from './utils/SoundEngine';

export function App() {
  const {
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
  } = useMnmeoState();

  // Navigation & View Routing State ('home' | 'session' | 'analytics')
  const [activeView, setActiveView] = useState('home');

  // Study Session State
  const [sessionCards, setSessionCards] = useState([]);
  const [sessionMode, setSessionMode] = useState('flip'); // 'flip' | 'match' | 'blank'

  // Modals Open States
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [cardModalTab, setCardModalTab] = useState('add');
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);

  // Trigger Study Session
  const handleStartSession = (targetCards, mode = 'flip') => {
    if (!targetCards || targetCards.length === 0) {
      alert("No cards selected for this study mode.");
      return;
    }
    soundEngine.playFlip();
    setSessionCards(targetCards);
    setSessionMode(mode);
    setActiveView('session');
  };

  const handleFinishSession = () => {
    setActiveView('home');
  };

  const handleOpenAddModal = () => {
    setCardModalTab('add');
    setIsCardModalOpen(true);
  };

  const handleOpenImportModal = () => {
    setCardModalTab('import');
    setIsCardModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans pb-12 selection:bg-pink-500 selection:text-black">
      
      {/* Top Gamification & Navigation Header */}
      <DuoStreakTracker
        userState={userState}
        onToggleSound={toggleSound}
        onOpenAddModal={handleOpenAddModal}
        onOpenImportModal={handleOpenImportModal}
        onOpenAnalytics={() => setActiveView(activeView === 'analytics' ? 'home' : 'analytics')}
        onOpenNotifications={() => setIsNotificationModalOpen(true)}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeView === 'home' && (
          <CategoryPackGrid
            cards={cards}
            onStartSession={handleStartSession}
            onExportPack={exportJsonPack}
            onOpenImport={handleOpenImportModal}
          />
        )}

        {activeView === 'session' && (
          <ReviewSession
            sessionCards={sessionCards}
            mode={sessionMode}
            onRecordReview={recordReview}
            onAddXP={addXP}
            onFinishSession={handleFinishSession}
          />
        )}

        {activeView === 'analytics' && (
          <AnalyticsChartDashboard
            cards={cards}
            userState={userState}
            onResetProgress={resetProgress}
            onExportAll={() => exportJsonPack('ALL')}
          />
        )}
      </main>

      {/* Footer Branding */}
      <footer className="mt-12 text-center text-xs text-slate-500 font-bold border-t border-slate-900 pt-6">
        <p>mnmeo — Neo-Brutalist Spaced Repetition Vocabulary Builder</p>
        <p className="mt-1 text-[11px] text-slate-600">Built with React, Tailwind CSS, Web Audio API & SuperMemo-2 (SM-2)</p>
      </footer>

      {/* Modals & Overlay Portals */}
      <CardManagerModal
        cards={cards}
        onAddCard={addCard}
        onUpdateCard={updateCard}
        onDeleteCard={deleteCard}
        onImportPack={importJsonPack}
        onExportPack={exportJsonPack}
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
        initialTab={cardModalTab}
      />

      <ToastNotificationSystem
        userState={userState}
        onUpdateSettings={updateUserSettings}
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
      />

    </div>
  );
}

export default App;
