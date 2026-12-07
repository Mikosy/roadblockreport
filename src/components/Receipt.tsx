'use client';

import { useState } from 'react';
import type { Report } from '@/types/report';

type Props = { visible: boolean; report: Report | null; onTrack: () => void; onNew: () => void };

export default function Receipt({ visible, report, onTrack, onNew }: Props) {
  const [copied, setCopied] = useState(false);

  function copyRef() {
    navigator.clipboard.writeText(report?.reference ?? 'RB-84920174');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div id="view-receipt" className={`${visible ? '' : 'hidden '}max-w-xl mx-auto`}>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm text-center">
        <div className="w-14 h-14 rounded-full bg-jrb-100 text-jrb-600 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/></svg>
        </div>
        <h2 className="text-xl font-bold text-slate-900">Report Submitted Successfully</h2>
        <p className="text-sm text-slate-600 mt-1">
          Your report has been logged in the Joint Revenue Board Enforcement Engine. Save your reference number below to track progress.
        </p>

        <div className="mt-6 bg-jrb-50 border-2 border-jrb-200 rounded-2xl p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-jrb-700">Official Reference Number</div>
          <div className="flex items-center justify-center gap-3 mt-1.5">
            <span id="receipt-ref" className="text-2xl sm:text-3xl font-extrabold tracking-wider text-slate-900 font-mono">{report?.reference ?? 'RB-84920174'}</span>
            <button onClick={copyRef} className="p-2 rounded-lg bg-white border border-jrb-200 text-jrb-700 hover:bg-jrb-100 transition" title="Copy Reference">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </button>
          </div>
          <div id="copy-toast" className={`text-xs font-semibold text-jrb-600 mt-1${copied ? '' : ' hidden'}`}>Copied to clipboard!</div>
        </div>

        <div id="receipt-summary" className="mt-5 text-left bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-2">
          {report && (
      <>
        <div className="flex justify-between"><span className="text-slate-500">Location:</span><span className="font-semibold text-slate-800">{report.road_name} ({report.lga_name}, {report.state_name})</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Closest Landmark:</span><span className="font-semibold text-slate-800">{report.landmark}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Threat Level:</span><span className={`font-bold uppercase ${report.armed_status === 'armed' ? 'text-red-600' : 'text-jrb-700'}`}>{report.armed_status}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Routing Status:</span><span className="font-semibold text-slate-800">{report.case_info ? 'Escalated (' + report.case_info.case_number + ')' : 'Received — Awaiting Triage'}</span></div>
      </>
    )}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button onClick={onTrack} className="flex-1 bg-jrb-600 hover:bg-jrb-700 text-white font-semibold py-3 px-4 rounded-xl text-sm transition">
            Track This Report Now
          </button>
          <button onClick={onNew} className="flex-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold py-3 px-4 rounded-xl text-sm transition">
            Submit Another Report
          </button>
        </div>
      </div>
    </div>
  );
}