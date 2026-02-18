
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, FileText, Trash2, ChevronRight, ArrowLeft } from 'lucide-react';
import { useNotification } from '../App';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

const Notes: React.FC = () => {
  const { notify } = useNotification();
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('dlm_notes');
    return saved ? JSON.parse(saved) : [
      { id: '1', title: 'Getting Started', content: 'Welcome to your premium daily life manager. Use this module to draft your ideas.', updatedAt: 'Today' }
    ];
  });

  const [activeNoteId, setActiveNoteId] = useState<string | null>(notes.length > 0 ? notes[0].id : null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isEditorVisibleOnMobile, setIsEditorVisibleOnMobile] = useState(false);
  
  const saveTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem('dlm_notes', JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find(n => n.id === activeNoteId) || notes[0];

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setIsSaving(true);
    
    setNotes(prev => prev.map(n => 
      n.id === activeNoteId ? { ...n, [name]: value, updatedAt: 'Just now' } : n
    ));

    if (saveTimeoutRef.current) window.clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = window.setTimeout(() => {
      setIsSaving(false);
      // We don't notify on every keystroke to avoid spamming
    }, 1000);
  };

  const createNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Document',
      content: '',
      updatedAt: 'Just now'
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setIsEditorVisibleOnMobile(true);
    notify('New note created', 'success');
  };

  const deleteNote = (id: string) => {
    const remaining = notes.filter(n => n.id !== id);
    setNotes(remaining);
    if (remaining.length > 0) {
      setActiveNoteId(remaining[0].id);
    } else {
      setActiveNoteId(null);
    }
    setIsEditorVisibleOnMobile(false);
    notify('Note moved to trash', 'info');
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-120px)] md:h-[calc(100vh-160px)] flex bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden relative">
      
      {/* Sidebar List */}
      <div className={`w-full md:w-80 flex-shrink-0 border-r border-slate-100 dark:border-slate-800 flex flex-col transition-all duration-300 ${
        isEditorVisibleOnMobile ? 'hidden md:flex' : 'flex'
      }`}>
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-xs font-bold dark:text-white"
            />
          </div>
          <button 
            onClick={createNote}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg"
          >
            <Plus size={16} />
            New Note
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {filteredNotes.length === 0 ? (
             <p className="text-center py-10 text-slate-400 font-bold text-xs uppercase">No notes</p>
          ) : (
            filteredNotes.map(note => (
              <button
                key={note.id}
                onClick={() => { setActiveNoteId(note.id); setIsEditorVisibleOnMobile(true); }}
                className={`w-full p-5 text-left transition-all rounded-[1.5rem] mb-1 flex items-start justify-between group ${
                  activeNoteId === note.id ? 'bg-indigo-50/80 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex-1 min-w-0 pr-3">
                  <h4 className={`font-black text-sm truncate mb-1.5 ${activeNoteId === note.id ? 'text-indigo-600 dark:text-indigo-400' : 'dark:text-white'}`}>
                    {note.title || 'Untitled'}
                  </h4>
                  <p className="text-xs text-slate-400 truncate leading-relaxed">{note.content || '...'}</p>
                </div>
                <ChevronRight size={14} className={`mt-1 text-slate-300 transition-transform ${activeNoteId === note.id ? 'translate-x-1 text-indigo-400' : ''}`} />
              </button>
            ))
          )}
        </div>
      </div>

      {/* Editor Area */}
      <div className={`flex-1 flex flex-col relative min-w-0 bg-white dark:bg-slate-900 transition-all duration-300 ${
        isEditorVisibleOnMobile ? 'flex' : 'hidden md:flex'
      }`}>
        {activeNoteId ? (
          <>
            <header className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10">
              <div className="flex items-center gap-3">
                <button onClick={() => setIsEditorVisibleOnMobile(false)} className="md:hidden p-2 text-slate-400 hover:text-indigo-600">
                  <ArrowLeft size={20} />
                </button>
                <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <FileText size={14} />
                  <span className="dark:text-white truncate">{activeNote.title}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <AnimatePresence>
                  {isSaving && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[10px] font-black uppercase text-emerald-500">
                      Saving...
                    </motion.div>
                  )}
                </AnimatePresence>
                <button onClick={() => deleteNote(activeNoteId)} className="p-2.5 text-slate-300 hover:text-rose-500 transition-all">
                  <Trash2 size={18} />
                </button>
              </div>
            </header>

            <div className="flex-1 p-6 md:p-16 overflow-y-auto">
              <input 
                type="text" name="title" value={activeNote.title} onChange={handleNoteChange}
                placeholder="Title"
                className="w-full text-3xl md:text-5xl font-black bg-transparent border-none outline-none dark:text-white placeholder:text-slate-100 mb-8"
              />
              <textarea
                name="content" value={activeNote.content} onChange={handleNoteChange}
                placeholder="Write something..."
                className="w-full h-[calc(100%-100px)] bg-transparent border-none outline-none dark:text-slate-300 resize-none leading-relaxed text-lg"
              />
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300">
             <FileText size={64} className="opacity-10 mb-4" />
             <p className="font-bold">Select or create a note to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;
