import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2, AlertCircle, X, Sparkles, Clock, Volume2 } from 'lucide-react';
import { soundEngine } from '../utils/SoundEngine';

export function ToastNotificationSystem({ 
  userState, 
  onUpdateSettings, 
  isOpen, 
  onClose 
}) {
  const [permissionState, setPermissionState] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );
  const [reminderTime, setReminderTime] = useState(userState.notificationTime || '09:00');
  const [testSent, setTestSent] = useState(false);

  useEffect(() => {
    if (typeof Notification !== 'undefined') {
      setPermissionState(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (typeof Notification === 'undefined') {
      alert("Browser Notification API is not supported in this browser.");
      return;
    }
    const res = await Notification.requestPermission();
    setPermissionState(res);
    if (res === 'granted') {
      onUpdateSettings({ notificationsEnabled: true });
      soundEngine.playCorrect();
    }
  };

  const sendTestNotification = () => {
    if (permissionState === 'granted') {
      new Notification("⚡ mnmeo Daily Reminder", {
        body: `🔥 Keep your ${userState.streakCount}-day streak alive! Review your due vocabulary cards now.`,
        icon: '/favicon.ico'
      });
      setTestSent(true);
      soundEngine.playCorrect();
      setTimeout(() => setTestSent(false), 3000);
    } else {
      requestPermission();
    }
  };

  const handleSaveTime = (e) => {
    e.preventDefault();
    onUpdateSettings({ 
      notificationTime: reminderTime,
      notificationsEnabled: true
    });
    soundEngine.playCorrect();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border-4 border-black rounded-3xl max-w-md w-full p-6 shadow-neo-xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-rose-500 text-black p-2 rounded-xl border-2 border-black font-black shadow-neo-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-sky-400 border-3 border-black p-3 rounded-2xl shadow-neo">
            <Bell className="w-6 h-6 text-black" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-black text-white m-0">DAILY REMINDERS</h3>
            <p className="text-xs text-slate-300 font-bold">Never break your Duolingo-style daily streak!</p>
          </div>
        </div>

        {/* Status Box */}
        <div className="bg-slate-800 border-2 border-black rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black text-slate-200">NOTIFICATION STATUS:</span>
            {permissionState === 'granted' ? (
              <span className="bg-lime-400 text-black text-xs font-black px-2.5 py-1 rounded-full border border-black flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>ENABLED</span>
              </span>
            ) : (
              <button
                onClick={requestPermission}
                className="bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black px-3 py-1 rounded-full border border-black shadow-neo-sm"
              >
                ENABLE REMINDERS
              </button>
            )}
          </div>

          <p className="text-xs text-slate-400 mt-2 font-bold leading-relaxed">
            {permissionState === 'granted'
              ? 'Browser push notifications are active. You will receive a daily study nudge.'
              : 'Enable notification access in your browser to get streak protection reminders.'}
          </p>
        </div>

        {/* Reminder Time Form */}
        <form onSubmit={handleSaveTime} className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-black uppercase text-slate-300 mb-1.5 flex items-center gap-1">
              <Clock className="w-4 h-4 text-yellow-400" />
              <span>CUSTOM REMINDER TIME</span>
            </label>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="w-full bg-slate-800 text-white font-mono text-xl p-3 rounded-2xl border-3 border-black shadow-neo-sm focus:outline-none focus:border-yellow-400"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-neo bg-lime-400 text-black py-3 rounded-2xl font-black text-base"
          >
            SAVE REMINDER PREFERENCES
          </button>
        </form>

        {/* Test Notification Button */}
        {permissionState === 'granted' && (
          <button
            onClick={sendTestNotification}
            className="w-full btn-neo bg-sky-400 text-black py-2.5 rounded-2xl font-black text-xs flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{testSent ? 'TEST NOTIFICATION SENT!' : 'SEND TEST NOTIFICATION NOW'}</span>
          </button>
        )}

      </div>
    </div>
  );
}
