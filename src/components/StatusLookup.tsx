'use client';

import type { FormEvent } from 'react';
import type { Report } from '@/types/report';

export type StatusResult = Report | 'notfound' | null;

function NotFound() {
  return (
    <div className="text-center py-4">
      <div className="text-red-600 font-bold text-sm">No Matching Report Found</div>
      <p className="text-xs text-slate-500 mt-1">Please verify that both the Reference Number and the Reporter Phone Number match your submission.</p>
    </div>
  );
}

function ReportDetails({ report }: { report: Report }) {
  const badgeColor = report.case_info
    ? 'bg-emerald-100 text-jrb-800 border-emerald-200'
    : 'bg-amber-100 text-amber-800 border-amber-200';

  const statusLabel = report.case_info
    ? `Active Enforcement Case (${report.case_info.status.replace('_', ' ').toUpperCase()})`
    : 'Received — Under Command & Control Review';

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="text-xs font-mono text-slate-500">Reference: {report.reference}</span>
          <h3 className="text-lg font-bold text-slate-900">{report.road_name} • {report.landmark}</h3>
          <p className="text-xs text-slate-500">{report.lga_name}, {report.state_name} • Submitted {report.received_at}</p>
        </div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${badgeColor} self-start`}>
          {statusLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div><span className="text-slate-500 block">Armed Status</span><strong className={`uppercase ${report.armed_status === 'armed' ? 'text-red-600' : 'text-slate-800'}`}>{report.armed_status}</strong></div>
        <div><span className="text-slate-500 block">Assigned Office</span><strong className="text-slate-800">{report.case_info ? report.case_info.office : 'Central Triage Queue'}</strong></div>
        <div className="sm:col-span-2"><span className="text-slate-500 block">Reported Issue</span><p className="text-slate-700 mt-0.5">{report.description}</p></div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Action Timeline</h4>
        <ol className="relative border-l-2 border-jrb-200 ml-2 space-y-4">
          {report.updates.map((u, i) => (
            <li key={i} className="ml-4">
              <div className="absolute w-2.5 h-2.5 bg-jrb-600 rounded-full -left-[6px] mt-1 border-2 border-white"></div>
              <time className="text-[11px] font-semibold text-slate-400">{u.time}</time>
              <p className="text-xs text-slate-700 mt-0.5">{u.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

type Props = {
  visible: boolean;
  lookupRef: string;
  lookupPhone: string;
  result: StatusResult;
  onRef: (value: string) => void;
  onPhone: (value: string) => void;
  onLookup: (e: FormEvent<HTMLFormElement>) => void;
  onFillSample: () => void;
};

export default function StatusLookup({ visible, lookupRef, lookupPhone, result, onRef, onPhone, onLookup, onFillSample }: Props) {
  return (
    <div id="view-status" className={`${visible ? '' : 'hidden '}max-w-2xl mx-auto space-y-6`}>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
        <h2 className="text-xl font-bold text-slate-900">Track Submitted Report Status</h2>
        <p className="text-sm text-slate-500 mt-1">
          Enter your Reference Number and the Telephone Number used when submitting the report.
        </p>

        <form onSubmit={onLookup} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Reference Number <span className="text-red-500">*</span></label>
              <input type="text" id="lookup_ref" required value={lookupRef} onChange={(e) => onRef(e.target.value)} placeholder="e.g. RB-20268841"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Reporter Telephone Number <span className="text-red-500">*</span></label>
              <input type="tel" id="lookup_phone" required value={lookupPhone} onChange={(e) => onPhone(e.target.value)} placeholder="e.g. 02013303366"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600" />
            </div>
          </div>

          <button type="submit" className="w-full bg-jrb-600 hover:bg-jrb-700 text-white font-bold py-3 px-5 rounded-xl text-sm transition shadow-xs">
            Check Report Status
          </button>
        </form>

        {/* Demo Hint */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Sample: <strong className="font-mono text-slate-700">RB-20268841</strong> / <strong className="text-slate-700">02013303366</strong></span>
          <button type="button" onClick={onFillSample} className="text-jrb-600 font-semibold hover:underline">Fill Sample</button>
        </div>
      </div>

      {/* Status Result Card */}
      <div id="status-result" className={`${result ? '' : 'hidden '}bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5`}>
      {result === 'notfound' ? <NotFound /> : result ? <ReportDetails report={result} /> : null}
    </div>
    </div>
  );
}