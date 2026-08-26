import React from 'react';
import { ArrowLeft, Terminal, AlertTriangle, Home } from 'lucide-react';
import { ActiveSection } from '../types';

interface NotFoundViewProps {
  onNavigate: (section: ActiveSection) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate }) => {
  return (
    <div className="relative z-10 py-24 min-h-[70vh] flex items-center justify-center animate-fadeIn">
      <div className="max-w-xl mx-auto px-4 text-center space-y-8">
        {/* Status Code */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/50 border border-rose-800/40 text-rose-400 font-mono text-xs">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>HTTP_STATUS_404 // RESOURCE_NOT_FOUND</span>
          </div>
          <h1 className="text-6xl sm:text-7xl font-black font-mono text-white tracking-tighter glitch-effect">
            404
          </h1>
          <p className="text-sm font-mono text-[#89ceff]">
            NullPointerException in DispatcherServlet
          </p>
        </div>

        {/* Java Error Stack Simulator */}
        <div className="card-surface rounded-xl p-5 border border-[#1E293B] text-left font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 pb-2 border-b border-slate-900 text-[10px]">
            <span>// Java Virtual Machine Stack Trace</span>
            <span className="text-rose-400">FAULT_CODE_0x004</span>
          </div>
          <p className="text-rose-400 font-semibold">org.springframework.web.servlet.NoHandlerFoundException: No endpoint handler registered for this URI.</p>
          <p className="text-slate-400 pl-4">at org.springframework.web.servlet.DispatcherServlet.noHandlerFound(DispatcherServlet.java:1287)</p>
          <p className="text-slate-400 pl-4">at com.tsd.portfolio.config.RouteManager.resolve(RouteManager.java:42)</p>
          <p className="text-slate-300 pt-2 border-t border-slate-900 text-[11px]">
            System.out.println("The page or resource you are seeking does not exist in the routing table.");
          </p>
        </div>

        {/* Home Action */}
        <div className="flex justify-center">
          <button
            onClick={() => onNavigate('home')}
            id="not-found-home-btn"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-mono font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/40 shadow-lg transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to Safe Route (Home)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
