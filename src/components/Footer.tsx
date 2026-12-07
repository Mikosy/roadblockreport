export default function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-md border-t border-slate-200/80 mt-12">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2.5">
          <span className="font-extrabold text-base text-jrb-600">JRB</span>
          <span>Joint Revenue Board • Federal Republic of Nigeria</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <span>Contact Center: <strong className="text-slate-800">02013303366</strong></span>
          <span>Email: <a href="mailto:reportroadblock@jrb.gov.ng" className="text-jrb-600 font-semibold hover:underline">reportroadblock@jrb.gov.ng</a></span>
        </div>
      </div>
    </footer>
  );
}