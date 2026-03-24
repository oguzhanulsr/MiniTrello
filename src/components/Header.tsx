export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/80 px-6 py-4 backdrop-blur">
      <div className="relative w-full max-w-md">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
          🔍
        </span>
        <input
          type="text"
          placeholder="Panolarda, görevlerde ara..."
          className="h-10 w-full rounded-lg border border-slate-800 bg-slate-900/90 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 shadow-sm shadow-black/40 outline-none ring-0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50"
        />
      </div>

      <div className="ml-4 flex items-center gap-3">
        <button className="hidden rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-300 shadow-sm shadow-black/30 hover:border-indigo-500/80 hover:text-indigo-300 sm:inline-flex">
          + Yeni Görev
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-semibold text-white shadow-lg shadow-indigo-500/40">
          OG
        </div>
      </div>
    </header>
  );
}

