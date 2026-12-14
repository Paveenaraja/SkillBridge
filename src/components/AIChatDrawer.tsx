import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles, User, RefreshCw, ChevronDown, Zap } from 'lucide-react';
import { UserProfile } from '../types';

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

export const AIChatDrawer: React.FC<AIChatDrawerProps> = ({ isOpen, onClose, user }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hello ${user.name}! I am SkillBridge AI, your Career Discovery & Skill Intelligence Assistant. How can I help guide your learning roadmap, course selection, or job search today?`,
      time: 'Just now'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: {
            userName: user.name,
            education: user.education,
            careerGoal: user.careerGoal,
            xp: user.xp,
            skillScore: user.skillScore
          }
        })
      });

      const data = await res.json();
      const aiReply = data.reply || "I am here to guide your career path and skill development!";

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: aiReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "To become a **Data Analyst**, here is your 6-step roadmap:\n\n1. Master Python & Pandas\n2. SQL & Relational Queries\n3. Inferential Statistics\n4. Power BI Dashboarding\n5. Complete Flipkart Sales Project\n6. Verify skills in Skill Passport!",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-md bg-slate-900 border border-indigo-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[520px] text-slate-100 animate-fadeIn">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-slate-900 p-3.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
              SkillBridge AI Assistant
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            </h4>
            <p className="text-[10px] text-slate-400">Career Discovery & Skill Roadmap Guide</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Suggested Prompts */}
      <div className="p-2 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
        <button
          onClick={() => handleSend("I want to become a Data Analyst. What should I learn?")}
          className="bg-indigo-950/80 text-cyan-300 hover:bg-indigo-900 border border-indigo-800/60 px-2.5 py-1 rounded-full whitespace-nowrap transition"
        >
          💡 Data Analyst Roadmap
        </button>
        <button
          onClick={() => handleSend("Explain how VEGA ARIES V2 TinyML Edge AI works.")}
          className="bg-indigo-950/80 text-cyan-300 hover:bg-indigo-900 border border-indigo-800/60 px-2.5 py-1 rounded-full whitespace-nowrap transition"
        >
          ⚡ Edge AI & TinyML
        </button>
        <button
          onClick={() => handleSend("How does AI Job Matching calculate compatibility?")}
          className="bg-indigo-950/80 text-cyan-300 hover:bg-indigo-900 border border-indigo-800/60 px-2.5 py-1 rounded-full whitespace-nowrap transition"
        >
          🎯 Job Match Engine
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-slate-950/40 text-xs">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2 ${
              m.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {m.sender === 'ai' && (
              <div className="w-6 h-6 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`max-w-[82%] p-3 rounded-2xl space-y-1 ${
                m.sender === 'user'
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-800/90 border border-slate-700/80 text-slate-200 rounded-tl-none shadow-sm'
              }`}
            >
              <div className="whitespace-pre-wrap leading-relaxed">{m.text}</div>
              <div
                className={`text-[9px] text-right ${
                  m.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'
                }`}
              >
                {m.time}
              </div>
            </div>

            {m.sender === 'user' && (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-6 h-6 rounded-full shrink-0 border border-indigo-400 mt-0.5"
              />
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs p-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
            <span>SkillBridge AI is formulating career intelligence...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about careers, skills, projects or courses..."
          className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition"
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          className="p-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 rounded-xl transition disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
