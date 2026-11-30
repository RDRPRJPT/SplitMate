
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "../api";

function AddExpense({ groupID, members, onExpenseAdded }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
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

  const handleAddExpense = async (e) => {
    e.preventDefault();

    if (isSubmitting.current) return;

    setError("");
    setSuccess("");

    if (!description.trim()) {
      setError("Description is required");
      return;
    }

    if (
      !amount ||
      Number(amount) <= 0 ||
      !Number.isInteger(Number(amount))
    ) {
      setError("Enter a valid positive whole-number amount");
      return;
    }

    if (!paidBy) {
      setError("Please select who paid");
      return;
    }

    try {
      isSubmitting.current = true;
      setAdding(true);

      const data = await apiRequest("/api/expenses", {
        method: "POST",
        body: JSON.stringify({
          description: description.trim(),
          amount: Number(amount),
          paidBy: Number(paidBy),
          groupID: Number(groupID),
        }),
      });

      const payer = members.find(
        (member) => member.id === Number(paidBy)
      );

      onExpenseAdded({
        ...data,
        paid_by_name: payer?.name || "Unknown",
      });

      setDescription("");
      setAmount("");
      setPaidBy("");
      setSuccess("Expense added successfully!");
    } catch (error) {
      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      isSubmitting.current = false;
      setAdding(false);
    }
  };

  return (
    <form
      onSubmit={handleAddExpense}
      className="mt-6 space-y-4"
      aria-busy={adding}
    >
      <div>
        <label
          htmlFor="expense-description"
          className="mb-2 block text-sm text-slate-300"
        >
          Description
        </label>

        <input
          id="expense-description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Dinner, Petrol, Hotel..."
          disabled={adding}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-lime-300 disabled:opacity-60"
        />
      </div>

      <div>
        <label
          htmlFor="expense-amount"
          className="mb-2 block text-sm text-slate-300"
        >
          Amount (₹)
        </label>

        <input
          id="expense-amount"
          type="number"
          min="1"
          step="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g. 900"
          disabled={adding}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-lime-300 disabled:opacity-60"
        />
      </div>

      <div>
        <label
          htmlFor="expense-payer"
          className="mb-2 block text-sm text-slate-300"
        >
          Paid by
        </label>

        <select
          id="expense-payer"
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
          disabled={adding || members.length === 0}
          className="w-full rounded-xl border border-white/10 bg-[#151F30] px-4 py-3 text-white outline-none focus:border-lime-300 disabled:opacity-60"
        >
          <option value="">Select a member</option>

          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>

        {members.length === 0 && (
          <p className="mt-2 text-xs text-slate-500">
            Add members before creating an expense.
          </p>
        )}
      </div>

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

      <button
        type="submit"
        disabled={adding || members.length === 0}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-300 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {adding ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
            Adding expense...
          </>
        ) : (
          "+ Add Expense"
        )}
      </button>
    </form>
  );
}

export default AddExpense;
