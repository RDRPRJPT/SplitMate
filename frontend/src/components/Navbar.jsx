
function Navbar() {
  return (
    <nav className="border-b border-white/10 bg-[#0B1120]/80 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Brand icon */}
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime-300/20 bg-lime-300/10 transition hover:rotate-6">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="5"
                width="13"
                height="15"
                rx="2.5"
                stroke="#D9F99D"
                strokeWidth="1.8"
              />
              <path
                d="M8 9H15"
                stroke="#D9F99D"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M8 13H12"
                stroke="#D9F99D"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M16 9L19 12L16 15"
                stroke="#D9F99D"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Brand name */}
          <div>
            <h1 className="text-xl font-black tracking-tight sm:text-2xl">
              split<span className="text-lime-300">mate.</span>
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Split fair. Stay friends.
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 sm:flex">
          <span className="h-2 w-2 rounded-full bg-lime-300" />
          Your expense space
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <span className="h-2 w-2 rounded-full bg-lime-300" />
          <span className="text-xs text-slate-400">Split fair</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
