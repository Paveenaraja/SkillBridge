import React from 'react';
import { Bell, X, Check, Briefcase, Cpu, Award, FolderGit2 } from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end pt-16 pr-4 sm:pr-8 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-sm w-full text-slate-100 shadow-2xl overflow-hidden">
        
        <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-cyan-400" />
            <h4 className="font-bold text-xs text-white">Notifications</h4>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllAsRead}
              className="text-[10px] text-cyan-400 hover:underline font-semibold"
            >
              Mark all read
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-3 max-h-80 overflow-y-auto space-y-2 text-xs">
          {notifications.map((n) => {
            return (
              <div
                key={n.id}
                className={`p-3 rounded-xl border transition ${
                  n.read
                    ? 'bg-slate-950/40 border-slate-800/80 text-slate-400'
                    : 'bg-indigo-950/40 border-indigo-500/40 text-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-white text-xs">{n.title}</div>
                  <span className="text-[9px] text-slate-400 whitespace-nowrap">{n.time}</span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1 leading-normal">{n.message}</p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
