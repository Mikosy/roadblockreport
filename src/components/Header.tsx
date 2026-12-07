'use client';

export type Tab = 'report' | 'status';

const BASE = 'flex-1 sm:flex-initial px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2';
const ACTIVE = `${BASE} bg-jrb-600 text-white shadow-xs`;
const INACTIVE = `${BASE} text-slate-600 hover:text-slate-900`;

export default function Header({ tab, onTab }: { tab: Tab; onTab: (tab: Tab) => void }) {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* JRB Brand Lockup matching Command & Control Screenshot */}
        <div className="flex items-center gap-3.5">
          <div className="flex items-center select-none">
            <span className="text-3xl font-extrabold tracking-tighter text-jrb-600 leading-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/cropped-jrb-logo.png" className="w-16" alt="jrb-logo" />
            </span>
            <div className="ml-2.5 pl-2.5 border-l-2 border-jrb-600/30 leading-tight">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Joint Revenue</div>
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Board</div>
              <div className="text-[10px] font-semibold text-jrb-600 tracking-wide">Public Enforcement Portal</div>
            </div>
          </div>
        </div>

        {/* Mode Switcher: Submit Report vs Check Status */}
        <nav className="flex bg-slate-100/80 p-1 rounded-2xl border border-slate-200 w-full sm:w-auto">
          <button id="tab-report" onClick={() => onTab('report')} className={tab === 'report' ? ACTIVE : INACTIVE}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            Report Roadblock
          </button>
          <button id="tab-status" onClick={() => onTab('status')} className={tab === 'status' ? ACTIVE : INACTIVE}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            Track Report Status
          </button>
        </nav>
      </div>
    </header>
  );
}