
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "../api";

function AddMember({ groupID, onMemberAdded }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isSubmitting = useRef(false);

  // Automatically dismiss success notification after 3 seconds.
  useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
      setSuccess("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [success]);

  // Fetch all available users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest("/api/users");
      setUsers(data);
    } catch (error) {
      setError(error.message || "Unable to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add selected user to the group
  const handleAddMember = async (e) => {
    e.preventDefault();

    if (isSubmitting.current) return;

    setError("");
    setSuccess("");

    if (!selectedUser) {
      setError("Please select a user");
      return;
    }

    const addedUser = users.find(
      (user) => user.id === Number(selectedUser)
    );

    if (!addedUser) {
      setError("Selected user could not be found. Please try again.");
      return;
    }

    try {
      isSubmitting.current = true;
      setAdding(true);

      await apiRequest(`/api/groups/${groupID}/members`, {
        method: "POST",
        body: JSON.stringify({
          userID: Number(selectedUser),
        }),
      });

      onMemberAdded(addedUser);

      setSelectedUser("");
      setSuccess("Member added successfully!");
    } catch (error) {
      setError(error.message || "Unable to add member. Please try again.");
    } finally {
      isSubmitting.current = false;
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-6 flex items-center gap-3 text-sm text-slate-400">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-500/30 border-t-lime-300" />
        Loading users...
      </div>
    );
  }

  if (error && users.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-red-400/20 bg-red-400/10 p-4">
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>

        <button
          type="button"
          onClick={fetchUsers}
          className="mt-3 rounded-lg border border-red-400/30 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-400/10"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleAddMember}
      className="mt-6 space-y-3"
      aria-busy={adding}
    >
      <label
        htmlFor="select-member"
        className="block text-sm text-slate-300"
      >
        Select a user
      </label>

      {users.length === 0 ? (
        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-400">
          No users are currently available to add.
        </p>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            id="select-member"
            value={selectedUser}
            onChange={(e) => {
              setSelectedUser(e.target.value);
              setError("");
              setSuccess("");
            }}
            disabled={adding}
            className="min-w-0 w-full flex-1 rounded-xl border border-white/10 bg-[#151F30] px-4 py-3 text-white outline-none focus:border-lime-300 disabled:opacity-60"
          >
            <option value="">Choose a user</option>

            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={adding || !selectedUser}
            className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-lime-300 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {adding ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
                Adding...
              </>
            ) : (
              "+ Add Member"
            )}
          </button>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2 text-sm text-red-400"
        >
          {error}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="rounded-lg border border-lime-300/20 bg-lime-300/10 px-3 py-2 text-sm text-lime-300"
        >
          {success}
        </p>
      )}
    </form>
  );
}

export default AddMember;
