export default function TopBar() {
  return (
    <div className="bg-jrb-800 text-white text-xs py-2 px-4 border-b border-jrb-700">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-medium tracking-wide">OFFICIAL PORTAL • reportroadblock.jrb.gov.ng</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-emerald-100">
          <a href="tel:02013303366" className="hover:text-white flex items-center gap-1.5 font-medium transition">
            <svg className="w-3.5 h-3.5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            Contact Center: 02013303366
          </a>
          <span className="hidden sm:inline text-jrb-600">|</span>
          <a href="mailto:reportroadblock@jrb.gov.ng" className="hover:text-white flex items-center gap-1.5 font-medium transition">
            <svg className="w-3.5 h-3.5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            reportroadblock@jrb.gov.ng
          </a>
        </div>
      </div>
    </div>
  );
}