export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 py-6 text-slate-100">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/90 text-lg font-bold shadow-md shadow-indigo-500/40">
          M
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-wide text-slate-100">
            Mini Trello
          </span>
          <span className="text-xs text-slate-400">Project dashboard</span>
        </div>
      </div>

      <nav className="space-y-1 text-sm font-medium">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-slate-100 transition hover:bg-slate-800/70">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500/20 text-xs text-indigo-300 ring-1 ring-indigo-500/30">
            P
          </span>
          <span>Projelerim</span>
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-slate-400 transition hover:bg-slate-800/70 hover:text-slate-100">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-700/60 text-xs text-slate-300">
            ⚙
          </span>
          <span>Ayarlar</span>
        </button>
      </nav>
    </aside>
  );
}

