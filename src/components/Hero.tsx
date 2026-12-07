export default function Hero() {
  return (
    <div className="hero rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
      <div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/15 text-emerald-50 mb-2">
          No Login Required • Instant Reference Number
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">Report an Illegal Roadblock or Revenue Checkpoint</h1>
        <p className="text-emerald-100 text-sm mt-1 max-w-2xl">
          Help eliminate unauthorized roadblocks, illegal sticker sales, and extortion on Nigerian highways. Your report routes directly to JRB Command & Control.
        </p>
      </div>
      <div className="bg-white/10 backdrop-blur-md border border-white/25 rounded-2xl p-4 text-xs shrink-0 w-full md:w-auto">
        <div className="font-semibold text-emerald-200 uppercase tracking-wider text-[10px]">Need Immediate Help?</div>
        <div className="font-bold text-base mt-0.5">02013303366</div>
        <div className="text-emerald-100">reportroadblock@jrb.gov.ng</div>
      </div>
    </div>
  );
}