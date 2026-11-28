
import GroupCard from "../components/GroupCard";

function Dashboard({
  groups,
  loading,
  error,
  onCreateGroup,
  onSelectGroup,
  onRetry,
}) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
      <section className="mb-10 sm:mb-14">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
          Your space / Overview
        </p>

        <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-6xl">
          Expenses, without
          <br className="hidden sm:block" />
          the <span className="text-lime-300">awkwardness.</span>
        </h2>

        <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
          Your groups. Your people. Every rupee accounted for.
          Keep track of shared expenses without the headache.
        </p>
      </section>

      <section>
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-bold">Your groups</h3>
            <p className="mt-1 text-sm text-slate-400">
              All your shared spaces in one place.
            </p>
          </div>

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <span className="rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-sm font-medium text-lime-300">
              {groups.length} {groups.length === 1 ? "group" : "groups"}
            </span>

            <button
              type="button"
              onClick={onCreateGroup}
              className="whitespace-nowrap rounded-full bg-lime-300 px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:scale-105 hover:bg-lime-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              + New Group
            </button>
          </div>
        </div>

        {loading ? (
          <div
            className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-12"
            role="status"
          >
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-500/30 border-t-lime-300" />
            <p className="mt-4 text-sm text-slate-400">
              Loading your groups...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/[0.06] px-5 py-8 text-center">
            <div className="text-3xl" aria-hidden="true">
              ⚠️
            </div>

            <h4 className="mt-3 text-lg font-semibold text-white">
              Couldn't load your groups
            </h4>

            <p className="mt-2 text-sm text-red-300" role="alert">
              {error}
            </p>

            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 rounded-xl border border-red-400/30 px-5 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
              >
                Try Again
              </button>
            )}
          </div>
        ) : groups.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-12 text-center">
            <div className="text-4xl" aria-hidden="true">
              👥
            </div>

            <h4 className="mt-4 text-xl font-semibold text-white">
              No groups yet
            </h4>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
              Start sharing expenses with friends, family, or
              roommates. Create your first group to get started.
            </p>

            <button
              type="button"
              onClick={onCreateGroup}
              className="mt-6 rounded-xl bg-lime-300 px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-lime-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              + Create Your First Group
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group, index) => (
              <GroupCard
                key={group.id}
                group={group}
                index={index}
                onClick={() => onSelectGroup(group)}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
