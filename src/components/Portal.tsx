'use client';

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import type { Tab } from '@/components/Header';
import Hero from '@/components/Hero';
import Receipt from '@/components/Receipt';
import ReportForm from '@/components/ReportForm';
import type { ReportFormHandle } from '@/components/ReportForm';
import StatusLookup from '@/components/StatusLookup';
import type { StatusResult } from '@/components/StatusLookup';
import TopBar from '@/components/TopBar';
import { seedReports } from '@/data/reports';
import { normalizePhone } from '@/lib/format';
import type { Report } from '@/types/report';

type View = 'report' | 'receipt' | 'status';

export default function Portal() {
  const [view, setView] = useState<View>('report');
  const [tab, setTab] = useState<Tab>('report');
  const [reports, setReports] = useState<Report[]>(seedReports);
  const [lastCreated, setLastCreated] = useState<Report | null>(null);
  const [lookupRef, setLookupRef] = useState('');
  const [lookupPhone, setLookupPhone] = useState('');
  const [result, setResult] = useState<StatusResult>(null);
  const formRef = useRef<ReportFormHandle>(null);

  function switchTab(next: Tab) {
    setView(next);
    setTab(next);
  }

  function handleSubmitted(report: Report) {
    setReports((prev) => [report, ...prev]);
    setLastCreated(report);
    setView('receipt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function trackCreatedReport() {
    if (!lastCreated) return;
    setLookupRef(lastCreated.reference);
    setLookupPhone(lastCreated.reporter_phone);
    switchTab('status');
    setResult(lastCreated);
  }

  function resetFormAndReturn() {
    formRef.current?.reset();
    switchTab('report');
  }

  function fillDemoLookup() {
    setLookupRef('RB-20268841');
    setLookupPhone('02013303366');
  }

  function handleStatusLookup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ref = lookupRef.trim().toUpperCase();
    const phone = normalizePhone(lookupPhone);
    const match = reports.find((r) => r.reference === ref && r.reporter_phone === phone);
    setResult(match ?? 'notfound');
  }

  return (
    <>
      <TopBar />
      <Header tab={tab} onTab={switchTab} />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-8">
        <div id="view-report" className={`${view === 'report' ? '' : 'hidden '}space-y-6`}>
          <Hero />
          <ReportForm ref={formRef} onSubmit={handleSubmitted} />
        </div>

        <Receipt
          visible={view === 'receipt'}
          report={lastCreated}
          onTrack={trackCreatedReport}
          onNew={resetFormAndReturn}
        />

        <StatusLookup
          visible={view === 'status'}
          lookupRef={lookupRef}
          lookupPhone={lookupPhone}
          result={result}
          onRef={setLookupRef}
          onPhone={setLookupPhone}
          onLookup={handleStatusLookup}
          onFillSample={fillDemoLookup}
        />
      </main>

      <Footer />
    </>
  );
}