
import { useRef } from "react";

function CreateGroupModal({
  showModal,
  onClose,
  onCreate,
  groupName,
  setGroupName,
  creating,
  createError,
}) {
  const isSubmitting = useRef(false);

  if (!showModal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting.current || creating) return;

    if (!groupName.trim()) return;

    try {
      isSubmitting.current = true;
      await onCreate(e);
    } finally {
      isSubmitting.current = false;
    }
  };

  const handleClose = () => {
    if (creating || isSubmitting.current) return;
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-group-title"
        className="my-auto w-full max-w-md rounded-2xl border border-white/10 bg-[#151F30] p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-lime-300">
              New workspace
            </p>

            <h3
              id="create-group-title"
              className="mt-2 text-2xl font-bold"
            >
              Create a group
            </h3>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={creating}
            aria-label="Close create group modal"
            className="rounded-lg px-2 text-2xl text-slate-400 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="group-name"
              className="mb-2 block text-sm text-slate-300"
            >
              Group name
            </label>

            <input
              id="group-name"
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="e.g. Goa Trip, Flat Expenses..."
              required
              disabled={creating}
              autoComplete="off"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-lime-300 disabled:opacity-60"
            />
          </div>

          {createError && (
            <p
              role="alert"
              className="rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2 text-sm text-red-400"
            >
              {createError}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              disabled={creating}
              className="rounded-full px-5 py-3 text-sm text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:py-2.5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={creating || !groupName.trim()}
              className="flex items-center justify-center gap-2 rounded-full bg-lime-300 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-50 sm:py-2.5"
            >
              {creating ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
                  Creating...
                </>
              ) : (
                "Create group"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateGroupModal;
