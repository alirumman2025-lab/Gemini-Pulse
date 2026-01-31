
import React from 'react';
import { ChatSession } from '../types';

interface Props {
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
}

export const Sidebar: React.FC<Props> = ({ sessions, currentSessionId, onSelectSession, onNewChat, onDeleteSession }) => {
  return (
    <div className="w-72 bg-slate-950 flex flex-col border-r border-slate-800 h-full">
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl border border-slate-700 transition-all font-medium text-sm shadow-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 space-y-1 custom-scrollbar">
        <div className="px-3 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Recent History</div>
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
              currentSessionId === session.id
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
            onClick={() => onSelectSession(session.id)}
          >
            <div className="text-lg opacity-60">
               {session.model.includes('pro') ? '🧠' : '🚀'}
            </div>
            <div className="flex-1 truncate text-sm">
              {session.title}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteSession(session.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ))}
        {sessions.length === 0 && (
          <div className="text-center py-10 px-4">
            <p className="text-xs text-slate-600">No chat history yet.</p>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-900 mt-auto">
        <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-slate-900/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center font-bold text-xs text-white">GP</div>
          <div className="flex-1 overflow-hidden">
            <div className="text-xs font-semibold truncate text-slate-200">Gemini Pulse User</div>
            <div className="text-[10px] text-slate-500 truncate">Pro Account</div>
          </div>
        </div>
      </div>
    </div>
  );
};
