
import React, { useEffect, useRef } from 'react';
import { Message } from '../types';

interface Props {
  messages: Message[];
  isTyping: boolean;
}

export const MessageList: React.FC<Props> = ({ messages, isTyping }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6 custom-scrollbar">
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50">
          <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-3xl">✨</div>
          <div>
            <h3 className="text-xl font-semibold">How can I help you today?</h3>
            <p className="text-sm max-w-xs mx-auto mt-2 text-slate-400">
              Start a conversation with Gemini Flash Lite for speed or Gemini 3 Pro for complex logic.
            </p>
          </div>
        </div>
      )}
      
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-4 ${
              msg.role === 'user'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-800 text-slate-100 border border-slate-700'
            }`}
          >
            <div className="text-xs opacity-50 mb-2 font-mono flex justify-between gap-4">
              <span>{msg.role === 'user' ? 'YOU' : msg.model?.toUpperCase() || 'GEMINI'}</span>
              <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div className="markdown-content whitespace-pre-wrap break-words leading-relaxed text-[15px]">
              {msg.content}
            </div>
          </div>
        </div>
      ))}

      {isTyping && (
        <div className="flex justify-start">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 flex gap-1">
            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
          </div>
        </div>
      )}
    </div>
  );
};
