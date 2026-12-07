'use client';

import { useImperativeHandle, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, Ref } from 'react';
import { NIGERIA_LOCATIONS } from '@/data/locations';
import { generateReference, normalizePhone } from '@/lib/format';
import type { ArmedStatus, Report } from '@/types/report';

export type ReportFormHandle = { reset: () => void };

const DEFAULT_GPS_LABEL = 'Use Current GPS';
const DEFAULT_FILE_LABEL = 'Attach photo or receipt (JPG, PNG, PDF up to 10MB)';

type Props = { onSubmit: (report: Report) => void; ref?: Ref<ReportFormHandle> };

export default function ReportForm({ onSubmit, ref }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [stateId, setStateId] = useState('');
  const [pickedState, setPickedState] = useState(false);
  const [armedAlert, setArmedAlert] = useState(false);
  const [coords, setCoords] = useState<{ lat: string; lng: string } | null>(null);
  const [gpsLabel, setGpsLabel] = useState(DEFAULT_GPS_LABEL);
  const [gpsTouched, setGpsTouched] = useState(false);
  const [fileLabel, setFileLabel] = useState(DEFAULT_FILE_LABEL);

  const stateObj = NIGERIA_LOCATIONS.find((s) => s.id === Number(stateId));

  function handleStateChange(e: ChangeEvent<HTMLSelectElement>) {
    setStateId(e.target.value);
    setPickedState(true);
  }

  function captureGPS() {
    setGpsTouched(true);
    setGpsLabel('Locating...');
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      setGpsLabel(DEFAULT_GPS_LABEL);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude.toFixed(6), lng: pos.coords.longitude.toFixed(6) });
        setGpsLabel('GPS Attached ✓');
      },
      () => {
        alert('Unable to retrieve GPS location. Please ensure location permission is enabled.');
        setGpsLabel(DEFAULT_GPS_LABEL);
      },
    );
  }

  function clearGPS() {
    setCoords(null);
    setGpsTouched(true);
    setGpsLabel(DEFAULT_GPS_LABEL);
  }

  function updateFileName(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setFileLabel(`${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);
  }

  useImperativeHandle(ref, () => ({
    reset() {
      formRef.current?.reset();
      setStateId('');
      setCoords(null);
      setGpsTouched(true);
      setGpsLabel(DEFAULT_GPS_LABEL);
      setArmedAlert(false);
      setFileLabel(DEFAULT_FILE_LABEL);
    },
  }), []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget.elements;
    const field = (id: string) => f.namedItem(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    const radio = (name: string) => (f.namedItem(name) as RadioNodeList).value;

    const st = NIGERIA_LOCATIONS.find((s) => s.id === Number(field('state_id').value));
    const lga = st?.lgas.find((l) => l.id === Number(field('lga_id').value));
    const armedStatus = radio('armed_status') as ArmedStatus;
    const caseSelect = field('reported_case_type') as HTMLSelectElement;

    const newReport: Report = {
      reference: generateReference(),
      reporter_name: field('reporter_name').value.trim(),
      reporter_phone: normalizePhone(field('reporter_phone').value),
      armed_status: armedStatus,
      state_name: st?.name || '',
      lga_name: lga?.name || '',
      road_name: field('road_name').value.trim(),
      landmark: field('landmark').value.trim(),
      reported_case_type: caseSelect.selectedOptions[0].text,
      description: field('description').value.trim(),
      status: armedStatus === 'armed' ? 'converted' : 'new',
      received_at: new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      case_info:
        armedStatus === 'armed'
          ? {
              case_number: `RBC-2026-${Math.floor(100000 + Math.random() * 900000)}`,
              status: 'open',
              priority: 'urgent',
              office: `JRB ${st?.name} State Enforcement Office`,
            }
          : null,
      updates: [
        { time: 'Just now', text: 'Report submitted via public portal (reportroadblock.jrb.gov.ng).' },
        armedStatus === 'armed'
          ? { time: 'Just now', text: 'URGENT escalation triggered automatically due to armed actors reported.' }
          : { time: 'Just now', text: 'Queued in Command & Control Triage Desk for verification.' },
      ],
      weapon_type: radio('weapon_type') || undefined,
      weapon_other_details: field('weapon_other_details').value.trim() || undefined,
      roadblock_actor: radio('roadblock_actor') || undefined,
      roadblock_actor_details: field('roadblock_actor_details').value.trim() || undefined,
    };

    onSubmit(newReport);
  }

  return (
      <form id="roadblock-form" ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Column (7 cols): Reporter + Location */}
        <div className="lg:col-span-7 space-y-6">

          {/* Card 1: Reporter Details */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="flex items-center gap-2.5 text-base font-bold text-slate-900"><span className="step-badge">1</span>Reporter Information</h2>
                <p className="text-xs text-slate-500">Your phone number is encrypted and used only to track your report status.</p>
              </div>
              <span className="text-xs font-medium text-jrb-700 bg-jrb-50 px-2.5 py-1 rounded-md border border-jrb-200">Encrypted</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Name of Reporter <span className="text-red-500">*</span></label>
                <input type="text" id="reporter_name" required placeholder="e.g. Emeka Nwankwo"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600 transition" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Telephone Number <span className="text-red-500">*</span></label>
                <input type="tel" id="reporter_phone" required placeholder="e.g. 02013303366"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600 transition" />
              </div>
            </div>
          </section>

          {/* Card 2: Location of Roadblock */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="flex items-center gap-2.5 text-base font-bold text-slate-900"><span className="step-badge">2</span>Location of Roadblock</h2>
                <p className="text-xs text-slate-500">State and LGA route this report to the nearest JRB enforcement desk.</p>
              </div>
              <button type="button" onClick={captureGPS} id="gps-btn"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-jrb-700 bg-jrb-50 hover:bg-jrb-100 border border-jrb-200 px-3 py-1.5 rounded-lg transition self-start">
                {!gpsTouched && (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  )}
                {gpsLabel}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">State <span className="text-red-500">*</span></label>
                <select id="state_id" required value={stateId} onChange={handleStateChange}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600">
                  <option value="">Select State...</option>
                    {NIGERIA_LOCATIONS.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Local Government (LGA) <span className="text-red-500">*</span></label>
                <select id="lga_id" required key={stateId}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600">
                  <option value="">{pickedState ? 'Select LGA...' : 'Select State first...'}</option>
                    {stateObj?.lgas.map((l) => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Name of Road / Highway <span className="text-red-500">*</span></label>
                <input type="text" id="road_name" required placeholder="e.g. Lagos-Ibadan Expressway"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Closest Landmark / Bus Stop <span className="text-red-500">*</span></label>
                <input type="text" id="landmark" required placeholder="e.g. Near Ojota Pedestrian Bridge"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600" />
              </div>
              <div className="sm:col-span-2" id="gps-display" style={{ display: coords ? 'block' : 'none' }}>
                <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-600">
                  <span id="gps-coords-text">{coords ? `GPS Captured: ${coords.lat}, ${coords.lng}` : 'Coordinates captured'}</span>
                  <button type="button" onClick={clearGPS} className="text-red-600 font-semibold hover:underline">Remove</button>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Right Column (5 cols): Armed Status + Issue Details */}
        <div className="lg:col-span-5 space-y-6">

          {/* Card 3: Threat / Armed Status */}
          <section id="armed-section" className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">

            <h2 className="flex items-center gap-2.5 text-base font-bold text-slate-900 mb-1"><span className="step-badge">3</span>Are the Actors Armed? <span className="text-red-500">*</span></h2>
            <p className="text-xs text-slate-500 mb-4">Indicate whether the individuals mounting the roadblock carry weapons.</p>

            <div className="grid grid-cols-3 gap-2.5">
              <label className="cursor-pointer">
                <input type="radio" name="armed_status" value="armed" required onChange={() => setArmedAlert(true)} className="peer sr-only" />
                <div className="rounded-xl border-2 border-slate-200 p-3 text-center transition peer-checked:border-red-600 peer-checked:bg-red-50 peer-checked:text-red-800 hover:border-slate-300">
                  <div className="text-sm font-bold">Armed</div>
                  <div className="text-[11px] text-slate-500 peer-checked:text-red-600 mt-0.5">Weapons seen</div>
                </div>
              </label>

              <label className="cursor-pointer">
                <input type="radio" name="armed_status" value="unarmed" required onChange={() => setArmedAlert(false)} className="peer sr-only" />
                <div className="rounded-xl border-2 border-slate-200 p-3 text-center transition peer-checked:border-jrb-600 peer-checked:bg-jrb-50 peer-checked:text-jrb-800 hover:border-slate-300">
                  <div className="text-sm font-bold">Unarmed</div>
                  <div className="text-[11px] text-slate-500 peer-checked:text-jrb-700 mt-0.5">No weapons</div>
                </div>
              </label>

              <label className="cursor-pointer">
                <input type="radio" name="armed_status" value="unknown" required onChange={() => setArmedAlert(false)} className="peer sr-only" />
                <div className="rounded-xl border-2 border-slate-200 p-3 text-center transition peer-checked:border-amber-500 peer-checked:bg-amber-50 peer-checked:text-amber-800 hover:border-slate-300">
                  <div className="text-sm font-bold">Not Sure</div>
                  <div className="text-[11px] text-slate-500 peer-checked:text-amber-700 mt-0.5">Unclear</div>
                </div>
              </label>
            </div>

            {/* Drop-down: what kind of weapon (shown only when Armed is selected) */}
            <div className="weapon-drop">
              <div>
                <div className="text-xs font-semibold text-slate-700 mb-2">What kind of weapon did you see?</div>
                <div className="flex flex-wrap gap-2.5">
                  <label className="cursor-pointer">
                    <input type="radio" name="weapon_type" value="gun" className="peer sr-only" />
                    <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition peer-checked:border-red-600 peer-checked:bg-red-50 peer-checked:text-red-800 hover:border-slate-300">Gun</div>
                  </label>

                  <label className="cursor-pointer">
                    <input type="radio" name="weapon_type" value="other" className="peer sr-only" />
                    <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition peer-checked:border-red-600 peer-checked:bg-red-50 peer-checked:text-red-800 hover:border-slate-300">Others</div>
                  </label>
                </div>

                {/* Nested drop-down: specify the other weapon */}
                <div className="weapon-other">
                  <div>
                    <label htmlFor="weapon_other_details" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Please specify <span className="font-medium text-slate-500">(optional)</span>
                    </label>
                    <input type="text" id="weapon_other_details" name="weapon_other_details" placeholder="e.g. machete, club, whip..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Armed Safety Warning */}
            <div id="armed-warning" className={`${armedAlert ? '' : 'hidden '}mt-3.5 bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-800 flex items-start gap-2.5`}>
              <svg className="w-4 h-4 text-red-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              <div>
                <span className="font-bold">Safety Priority:</span> Do not confront armed individuals. Keep a safe distance. Your report will be flagged as <span className="font-bold underline">URGENT</span> for immediate security dispatch.
              </div>
            </div>
          </section>

          {/* Who Is At The Roadblock (Optional) */}
          <section id="actor-section" className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">

            <h2 className="flex items-center gap-2.5 text-base font-bold text-slate-900 mb-4"><span className="step-badge">4</span>Who is at the roadblock? <span className="text-xs font-medium text-slate-500">(optional)</span></h2>

            <div className="flex flex-wrap gap-2.5">
              <label className="cursor-pointer">
                <input type="radio" name="roadblock_actor" value="irs" className="peer sr-only" />
                <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition peer-checked:border-jrb-600 peer-checked:bg-jrb-50 peer-checked:text-jrb-800 hover:border-slate-300">IRS</div>
              </label>

              <label className="cursor-pointer">
                <input type="radio" name="roadblock_actor" value="law_enforcement" className="peer sr-only" />
                <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition peer-checked:border-jrb-600 peer-checked:bg-jrb-50 peer-checked:text-jrb-800 hover:border-slate-300">Law Enforcement</div>
              </label>

              <label className="cursor-pointer">
                <input type="radio" name="roadblock_actor" value="enforcement_agent" className="peer sr-only" />
                <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition peer-checked:border-jrb-600 peer-checked:bg-jrb-50 peer-checked:text-jrb-800 hover:border-slate-300">Enforcement agent</div>
              </label>

              <label className="cursor-pointer">
                <input type="radio" name="roadblock_actor" value="civilian_unknown" className="peer sr-only" />
                <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition peer-checked:border-jrb-600 peer-checked:bg-jrb-50 peer-checked:text-jrb-800 hover:border-slate-300">Civilian / unknown</div>
              </label>
            </div>

            {/* Drop-down description box */}
            <div className="actor-drop">
              <div>
                <label htmlFor="roadblock_actor_details" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Describe what happened <span className="font-medium text-slate-500">(optional)</span>
                </label>
                <textarea id="roadblock_actor_details" name="roadblock_actor_details" rows={3}
                  placeholder="e.g. About 4 men in reflective vests, no visible ID, stopping every commercial bus and demanding payment..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600"></textarea>
              </div>
            </div>
          </section>

          {/* Card 4: Incident Description */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
            <h2 className="flex items-center gap-2.5 text-base font-bold text-slate-900 mb-1"><span className="step-badge">5</span>What is Happening?</h2>
            <p className="text-xs text-slate-500 mb-4">Describe the illegal activity clearly (e.g., selling stickers, demanding cash).</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Issue Category (Optional)</label>
                <select id="reported_case_type"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600">
                  <option value="unauthorized_collection">Unauthorized Cash / Levy Collection</option>
                  <option value="illegal_sticker_sales">Illegal Sticker / Emblem / Ticket Sales</option>
                  <option value="unapproved_checkpoint">Unapproved Roadblock / Barrier</option>
                  <option value="harassment_extortion">Driver Harassment / Vehicle Seizure</option>
                  <option value="other">Other Illegal Roadblock Activity</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Detailed Description <span className="text-red-500">*</span></label>
                <textarea id="description" rows={4} required
                  placeholder="Clearly state the issue: e.g. About 5 men in reflective vests are blocking the expressway, forcing commercial buses to buy ₦2,000 stickers and refusing to issue official receipts..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600"></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Vehicle Plate / Group Identifier (Optional)</label>
                <input type="text" id="vehicle_plate" placeholder="e.g. LND 482 XK (if patrol van/vehicle is present)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-jrb-600 focus:border-jrb-600" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Photo/Video Evidence (Optional)</label>
                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-jrb-600 rounded-xl p-3 cursor-pointer transition bg-slate-50/60">
                  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                  <span id="file-label" className="text-xs font-medium text-slate-600">{fileLabel}</span>
                  <input type="file" id="evidence_file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={updateFileName} />
                </label>
              </div>
            </div>

            <button type="submit"
              className="mt-6 w-full bg-jrb-600 hover:bg-jrb-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-sm transition flex items-center justify-center gap-2 text-sm cursor-pointer">
              <span>Submit Roadblock Report</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </section>

        </div>
      </form>
  );
}