import React, { useState } from 'react';
import { 
  PlusCircle, 
  Trash2, 
  Edit3, 
  Download, 
  Upload, 
  X, 
  Search, 
  Sparkles, 
  Check, 
  FileText,
  Code
} from 'lucide-react';
import { soundEngine } from '../utils/SoundEngine';

export function CardManagerModal({ 
  cards, 
  onAddCard, 
  onUpdateCard, 
  onDeleteCard, 
  onImportPack, 
  onExportPack, 
  isOpen, 
  onClose,
  initialTab = 'add'
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // New Card Form State
  const [newCard, setNewCard] = useState({
    word: '',
    phonetic: '',
    definition: '',
    example: '',
    synonyms: '',
    antonyms: '',
    mnemonic: '',
    emoji: '💡',
    category: 'GRE Master'
  });

  // JSON Paste / Upload State
  const [jsonText, setJsonText] = useState('');
  const [importStatus, setImportStatus] = useState(null);

  if (!isOpen) return null;

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newCard.word || !newCard.definition) {
      alert("Please enter both a Word and a Definition.");
      return;
    }
    onAddCard(newCard);
    soundEngine.playCorrect();
    setNewCard({
      word: '',
      phonetic: '',
      definition: '',
      example: '',
      synonyms: '',
      antonyms: '',
      mnemonic: '',
      emoji: '💡',
      category: newCard.category
    });
    alert("New card added successfully!");
  };

  const handleImportSubmit = (e) => {
    e.preventDefault();
    if (!jsonText.trim()) return;

    const res = onImportPack(jsonText);
    if (res.success) {
      soundEngine.playStreak();
      setImportStatus({ success: true, message: `Successfully imported ${res.count} new cards!` });
      setJsonText('');
    } else {
      soundEngine.playIncorrect();
      setImportStatus({ success: false, message: `Import error: ${res.error}` });
    }
  };

  // Filtered Cards for Library View
  const filteredCards = cards.filter(c => {
    const matchesSearch = c.word.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.definition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoriesList = Array.from(new Set(cards.map(c => c.category || 'Uncategorized')));

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border-4 border-black rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-neo-xl relative overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-slate-800 p-4 border-b-3 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-400" />
            <h3 className="font-display text-2xl font-black text-white m-0">VOCABULARY DECK MANAGER</h3>
          </div>

          <button
            onClick={onClose}
            className="bg-rose-500 text-black p-2 rounded-xl border-2 border-black font-black shadow-neo-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b-3 border-black bg-slate-950 p-2 gap-2">
          <button
            onClick={() => setActiveTab('add')}
            className={`btn-neo px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 flex-1 justify-center ${
              activeTab === 'add' ? 'bg-yellow-400 text-black' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>ADD NEW CARD</span>
          </button>

          <button
            onClick={() => setActiveTab('library')}
            className={`btn-neo px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 flex-1 justify-center ${
              activeTab === 'library' ? 'bg-sky-400 text-black' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>LIBRARY ({cards.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('import')}
            className={`btn-neo px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 flex-1 justify-center ${
              activeTab === 'import' ? 'bg-purple-400 text-black' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>JSON PACKS</span>
          </button>
        </div>


        {/* TAB 1: ADD NEW CARD FORM */}
        {activeTab === 'add' && (
          <div className="p-6 overflow-y-auto space-y-4">
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-300 mb-1">TARGET WORD *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ubiquitous"
                    value={newCard.word}
                    onChange={e => setNewCard({ ...newCard, word: e.target.value })}
                    className="w-full bg-slate-800 text-white font-bold p-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none focus:border-yellow-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-300 mb-1">PHONETIC PRONUNCIATION</label>
                  <input
                    type="text"
                    placeholder="e.g. /juːˈbɪk.wə.təs/"
                    value={newCard.phonetic}
                    onChange={e => setNewCard({ ...newCard, phonetic: e.target.value })}
                    className="w-full bg-slate-800 text-white font-mono p-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none focus:border-yellow-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">CLEAR DEFINITION *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. Present, appearing, or found everywhere at once."
                  value={newCard.definition}
                  onChange={e => setNewCard({ ...newCard, definition: e.target.value })}
                  className="w-full bg-slate-800 text-white font-bold p-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">CONTEXTUAL EXAMPLE SENTENCE</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Smartphones have become ubiquitous in modern society."
                  value={newCard.example}
                  onChange={e => setNewCard({ ...newCard, example: e.target.value })}
                  className="w-full bg-slate-800 text-white italic p-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none focus:border-yellow-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-300 mb-1">SYNONYMS (COMMA SEPARATED)</label>
                  <input
                    type="text"
                    placeholder="Omnipresent, Pervasive"
                    value={newCard.synonyms}
                    onChange={e => setNewCard({ ...newCard, synonyms: e.target.value })}
                    className="w-full bg-slate-800 text-white p-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-300 mb-1">CATEGORY PACK</label>
                  <select
                    value={newCard.category}
                    onChange={e => setNewCard({ ...newCard, category: e.target.value })}
                    className="w-full bg-slate-800 text-white font-bold p-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none"
                  >
                    <option value="GRE Master">GRE Master</option>
                    <option value="Tech & Developer">Tech & Developer</option>
                    <option value="Spanish Slang">Spanish Slang</option>
                    <option value="Cyberpunk Sci-Fi">Cyberpunk Sci-Fi</option>
                    <option value="Business & Finance">Business & Finance</option>
                    <option value="Custom Deck">Custom Deck</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-300 mb-1">MNEMONIC MEMORY TIP</label>
                  <input
                    type="text"
                    placeholder="Memory trick to remember..."
                    value={newCard.mnemonic}
                    onChange={e => setNewCard({ ...newCard, mnemonic: e.target.value })}
                    className="w-full bg-slate-800 text-white p-3 rounded-xl border-2 border-black shadow-neo-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-300 mb-1">VISUAL EMOJI</label>
                  <input
                    type="text"
                    maxLength={4}
                    placeholder="🌍"
                    value={newCard.emoji}
                    onChange={e => setNewCard({ ...newCard, emoji: e.target.value })}
                    className="w-full bg-slate-800 text-white text-center text-xl p-2.5 rounded-xl border-2 border-black shadow-neo-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-neo bg-yellow-400 text-black py-3.5 rounded-2xl font-black text-lg shadow-neo"
              >
                CREATE VOCABULARY CARD (+10 XP)
              </button>
            </form>
          </div>
        )}


        {/* TAB 2: VIEW LIBRARY & CRUD */}
        {activeTab === 'library' && (
          <div className="p-6 overflow-y-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="text"
                  placeholder="Search cards..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 text-white font-bold pl-10 pr-4 py-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="bg-slate-800 text-white font-bold px-4 py-3 rounded-xl border-2 border-black shadow-neo-sm focus:outline-none"
              >
                <option value="ALL">All Categories</option>
                {categoriesList.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {filteredCards.length === 0 ? (
                <div className="text-center py-8 text-slate-400 font-bold">No vocabulary cards match your search.</div>
              ) : (
                filteredCards.map(card => (
                  <div key={card.id} className="bg-slate-800 border-2 border-black rounded-2xl p-4 flex items-center justify-between gap-4 shadow-neo-sm">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{card.emoji}</span>
                        <span className="font-display font-black text-lg text-yellow-300">{card.word}</span>
                        <span className="bg-slate-900 text-slate-300 text-xs px-2 py-0.5 rounded border border-slate-700 font-bold">
                          {card.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-semibold mt-1 line-clamp-1">{card.definition}</p>
                    </div>

                    <button
                      onClick={() => {
                        if (window.confirm(`Delete "${card.word}"?`)) {
                          onDeleteCard(card.id);
                        }
                      }}
                      className="bg-rose-500 hover:bg-rose-400 text-black p-2 rounded-xl border-2 border-black shadow-neo-sm shrink-0"
                      title="Delete card"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}


        {/* TAB 3: OPEN-SOURCE JSON IMPORT & EXPORT */}
        {activeTab === 'import' && (
          <div className="p-6 overflow-y-auto space-y-6">
            
            {/* Open-Source Developer Note Banner */}
            <div className="bg-purple-950/60 border-2 border-purple-400 rounded-2xl p-4 text-purple-200 text-xs font-semibold leading-relaxed">
              <div className="flex items-center gap-2 text-purple-300 font-black text-sm mb-1">
                <Code className="w-4 h-4 text-purple-400" />
                <span>OPEN-SOURCE COMMUNITY PACK MODULE</span>
              </div>
              Contributors can craft custom word packs matching the schema: <code className="bg-black px-1.5 py-0.5 rounded text-yellow-400">[{`{ word, definition, example, synonyms, category }`}]</code> and load or share JSON files directly.
            </div>

            <form onSubmit={handleImportSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase text-slate-300 mb-1">
                  PASTE JSON WORD PACK CODE
                </label>
                <textarea
                  rows={6}
                  placeholder={`[\n  {\n    "word": "Idempotent",\n    "definition": "Produces same result no matter how many executions",\n    "example": "HTTP PUT requests are idempotent",\n    "category": "Tech & Developer"\n  }\n]`}
                  value={jsonText}
                  onChange={e => setJsonText(e.target.value)}
                  className="w-full bg-slate-950 text-emerald-400 font-mono text-xs p-3 rounded-2xl border-3 border-black shadow-neo-sm focus:outline-none"
                />
              </div>

              {importStatus && (
                <div className={`p-3 rounded-xl text-xs font-black border-2 border-black ${
                  importStatus.success ? 'bg-lime-400 text-black' : 'bg-rose-500 text-black'
                }`}>
                  {importStatus.message}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="btn-neo bg-purple-400 text-black px-6 py-3 rounded-2xl font-black text-sm flex-1 flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>LOAD JSON PACK (+25 XP)</span>
                </button>

                <button
                  type="button"
                  onClick={() => onExportPack('ALL')}
                  className="btn-neo bg-yellow-400 text-black px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>EXPORT DECK JSON</span>
                </button>
              </div>
            </form>

          </div>
        )}

      </div>
    </div>
  );
}
