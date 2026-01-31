
import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ModelSelector } from './components/ModelSelector';
import { MessageList } from './components/MessageList';
import { InputArea } from './components/InputArea';
import { ModelType, Message, ChatSession } from './types';
import { gemini } from './services/geminiService';

const App: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [activeModel, setActiveModel] = useState<ModelType>('gemini-3-flash-preview');
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Load state from local storage
  useEffect(() => {
    const saved = localStorage.getItem('gemini_pulse_sessions');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSessions(parsed);
        if (parsed.length > 0) {
          setCurrentSessionId(parsed[0].id);
          setActiveModel(parsed[0].model);
        }
      } catch (e) {
        console.error("Failed to load sessions", e);
      }
    }
  }, []);

  // Save state to local storage
  useEffect(() => {
    localStorage.setItem('gemini_pulse_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const currentSession = sessions.find(s => s.id === currentSessionId);

  const createNewChat = useCallback(() => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
      model: activeModel
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
  }, [activeModel]);

  const handleSendMessage = async (content: string) => {
    let session = currentSession;
    
    // Auto-create chat if none active
    if (!session) {
      const newId = Date.now().toString();
      session = {
        id: newId,
        title: 'New Chat',
        messages: [],
        createdAt: Date.now(),
        model: activeModel
      };
      setSessions(prev => [session!, ...prev]);
      setCurrentSessionId(newId);
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now()
    };

    // Update session locally first
    setSessions(prev => prev.map(s => 
      s.id === session!.id 
        ? { ...s, messages: [...s.messages, userMsg], model: activeModel }
        : s
    ));

    // Handle Title Generation for first message
    if (session.messages.length === 0) {
      gemini.generateTitle(content).then(title => {
        setSessions(prev => prev.map(s => s.id === session!.id ? { ...s, title } : s));
      });
    }

    setIsTyping(true);
    
    const assistantMsgId = (Date.now() + 1).toString();
    const assistantMsg: Message = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      model: activeModel,
      timestamp: Date.now()
    };

    setSessions(prev => prev.map(s => 
      s.id === session!.id 
        ? { ...s, messages: [...s.messages, assistantMsg] }
        : s
    ));

    try {
      const history = [...session.messages, userMsg].map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));

      let accumulatedContent = '';
      const stream = gemini.streamChat(activeModel, history);
      
      for await (const chunk of stream) {
        accumulatedContent += chunk;
        setSessions(prev => prev.map(s => 
          s.id === session!.id 
            ? {
                ...s,
                messages: s.messages.map(m => 
                  m.id === assistantMsgId ? { ...m, content: accumulatedContent } : m
                )
              }
            : s
        ));
      }
    } catch (error) {
      console.error("Chat error:", error);
      setSessions(prev => prev.map(s => 
        s.id === session!.id 
          ? {
              ...s,
              messages: s.messages.map(m => 
                m.id === assistantMsgId ? { ...m, content: "Sorry, I encountered an error. Please check your API configuration or try again." } : m
              )
            }
          : s
      ));
    } finally {
      setIsTyping(false);
    }
  };

  const deleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      setCurrentSessionId('');
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 overflow-hidden text-slate-100">
      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden absolute top-4 left-4 z-50">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 bg-slate-800 rounded-lg shadow-lg border border-slate-700"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>

      {/* Sidebar - Persistent on desktop, overlay on mobile */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out fixed md:relative z-40 h-full shadow-2xl md:shadow-none`}>
        <Sidebar 
          sessions={sessions}
          currentSessionId={currentSessionId}
          onSelectSession={(id) => {
            setCurrentSessionId(id);
            const sess = sessions.find(s => s.id === id);
            if (sess) setActiveModel(sess.model);
            if (window.innerWidth < 768) setIsSidebarOpen(false);
          }}
          onNewChat={createNewChat}
          onDeleteSession={deleteSession}
        />
      </div>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full bg-slate-950 relative">
        <ModelSelector selectedModel={activeModel} onSelect={setActiveModel} />
        
        <MessageList 
          messages={currentSession?.messages || []} 
          isTyping={isTyping} 
        />
        
        <InputArea onSend={handleSendMessage} disabled={isTyping} />
      </main>

      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
