
import { useEffect, useState } from "react";
import { apiRequest } from "../api";

import AddMembers from "../components/AddMembers";
import AddExpense from "../components/AddExpense";

function GroupDetails({ group, onBack }) {
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [financialError, setFinancialError] = useState("");
  const [financialLoading, setFinancialLoading] = useState(false);
  const [expandedExpense, setExpandedExpense] = useState(null);
  const [balances, setBalances] = useState([]);
  const [settlements, setSettlements] = useState([]);

  const [editingExpense, setEditingExpense] = useState(null);
  const [editDescription, setEditDescription] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editPaidBy, setEditPaidBy] = useState("");
  const [savingExpense, setSavingExpense] = useState(false);
  const [deletingExpense, setDeletingExpense] = useState(null);
  const [expenseActionError, setExpenseActionError] = useState("");

  // Refresh balances and suggested settlements independently
  const refreshFinancials = async () => {
    try {
      setFinancialLoading(true);
      setFinancialError("");

      const [balancesData, settlementsData] = await Promise.all([
        apiRequest(`/api/groups/${group.id}/balances`),
        apiRequest(`/api/groups/${group.id}/settlements`),
      ]);

      setBalances(balancesData);
      setSettlements(settlementsData);
    } catch (error) {
      setFinancialError(
        error.message || "Unable to refresh financial information."
      );
    } finally {
      setFinancialLoading(false);
    }
  };

  // Fetch all group data
  useEffect(() => {
    const fetchGroupData = async () => {
      try {
        setLoading(true);
        setError("");
        setFinancialError("");

        const [
          membersData,
          expensesData,
          balancesData,
          settlementsData,
        ] = await Promise.all([
          apiRequest(`/api/groups/${group.id}/members`),
          apiRequest(`/api/expenses?groupID=${group.id}`),
          apiRequest(`/api/groups/${group.id}/balances`),
          apiRequest(`/api/groups/${group.id}/settlements`),
        ]);

        setMembers(membersData);
        setExpenses(expensesData);
        setBalances(balancesData);
        setSettlements(settlementsData);
        setExpandedExpense(null);
        setEditingExpense(null);
        setExpenseActionError("");
      } catch (error) {
        setError(error.message || "Unable to load group data.");
      } finally {
        setLoading(false);
      }
    };

    fetchGroupData();
  }, [group.id, retry]);

  // Start editing an expense
  const startEditing = (expense) => {
    setEditingExpense(expense.id);
    setEditDescription(expense.description);
    setEditAmount(String(expense.amount));
    setEditPaidBy(String(expense.paid_by));
    setExpenseActionError("");
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingExpense(null);
    setEditDescription("");
    setEditAmount("");
    setEditPaidBy("");
    setExpenseActionError("");
  };

  // Save edited expense
  const handleUpdateExpense = async (expenseID) => {
    const description = editDescription.trim();
    const amount = Number(editAmount);
    const paidBy = Number(editPaidBy);

    if (!description) {
      setExpenseActionError("Description is required.");
      return;
    }

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      setExpenseActionError("Enter a valid positive whole-number amount.");
      return;
    }

    if (!Number.isSafeInteger(paidBy) || paidBy <= 0) {
      setExpenseActionError("Please select a valid payer.");
      return;
    }

    try {
      setSavingExpense(true);
      setExpenseActionError("");

      const updatedExpense = await apiRequest(
        `/api/expenses/${expenseID}`,
        {
          method: "PUT",
          body: JSON.stringify({
            description,
            amount,
            paidBy,
          }),
        }
      );

      setExpenses((previousExpenses) =>
        previousExpenses.map((expense) =>
          expense.id === expenseID ? updatedExpense : expense
        )
      );

      setEditingExpense(null);
      setEditDescription("");
      setEditAmount("");
      setEditPaidBy("");

      await refreshFinancials();
    } catch (error) {
      setExpenseActionError(
        error.message || "Unable to update expense."
      );
    } finally {
      setSavingExpense(false);
    }
  };

  // Delete an expense
  const handleDeleteExpense = async (expenseID) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingExpense(expenseID);
      setExpenseActionError("");

      await apiRequest(`/api/expenses/${expenseID}`, {
        method: "DELETE",
      });

      setExpenses((previousExpenses) =>
        previousExpenses.filter((expense) => expense.id !== expenseID)
      );

      if (expandedExpense === expenseID) {
        setExpandedExpense(null);
      }

      if (editingExpense === expenseID) {
        cancelEditing();
      }

      await refreshFinancials();
    } catch (error) {
      setExpenseActionError(
        error.message || "Unable to delete expense."
      );
    } finally {
      setDeletingExpense(null);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
      <button
        type="button"
        onClick={onBack}
        className="mb-10 rounded-full border border-white/10 px-5 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
      >
        ← Back to groups
      </button>

      <section>
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
          Your space / Group details
        </p>

        <h2 className="break-words text-3xl font-bold tracking-tight sm:text-6xl">
          {group.name}
        </h2>

        <p className="mt-4 text-sm text-slate-400">
          Group ID: {group.id}
        </p>
      </section>

      {/* Main loading state */}
      {loading && (
        <div
          className="mt-10 flex items-center gap-3 text-slate-400"
          role="status"
        >
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-lime-300/30 border-t-lime-300" />
          <span>Loading group data...</span>
        </div>
      )}

      {/* Main error state */}
      {!loading && error && (
        <div className="mt-10 rounded-2xl border border-red-400/20 bg-red-400/[0.05] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="text-2xl" aria-hidden="true">
              ⚠️
            </span>

            <div>
              <h3 className="font-semibold text-red-300">
                Couldn't load group data
              </h3>

              <p className="mt-2 break-words text-sm text-slate-400">
                {error}
              </p>

              <button
                type="button"
                onClick={() =>
                  setRetry((previousRetry) => previousRetry + 1)
                }
                className="mt-5 rounded-full bg-lime-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-lime-200"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Financial refresh error */}
          {financialError && (
            <div className="mt-8 flex flex-col gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="break-words text-sm text-red-300" role="alert">
                Couldn't refresh balances and settlements: {financialError}
              </p>

              <button
                type="button"
                onClick={refreshFinancials}
                disabled={financialLoading}
                className="shrink-0 rounded-full border border-red-400/30 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-400/10 disabled:opacity-50"
              >
                {financialLoading ? "Refreshing..." : "Retry"}
              </button>
            </div>
          )}

          {/* Balances and settlements */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Balances */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">Balances</h3>

                {financialLoading && (
                  <span className="text-xs text-slate-500">
                    Updating...
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-slate-400">
                See who owes and who gets money back
              </p>

              <div className="mt-6 space-y-4">
                {balances.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-8 text-center">
                    <div className="mb-3 text-3xl" aria-hidden="true">
                      💰
                    </div>

                    <p className="font-medium text-slate-300">
                      No balances to show yet
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      Add an expense to see how much each member owes or gets back.
                    </p>
                  </div>
                ) : (
                  balances.map((member) => (
                    <div
                      key={member.user_id}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="break-words text-slate-300">
                        {member.name}
                      </span>

                      <span
                        className={`shrink-0 text-right text-sm font-semibold ${
                          member.net_balance > 0
                            ? "text-lime-300"
                            : member.net_balance < 0
                            ? "text-red-400"
                            : "text-slate-400"
                        }`}
                      >
                        {member.net_balance > 0
                          ? `Gets ₹${member.net_balance}`
                          : member.net_balance < 0
                          ? `Owes ₹${Math.abs(member.net_balance)}`
                          : "Settled up"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Suggested settlements */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <h3 className="text-xl font-semibold">
                Suggested settlements
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Simplest way to settle the group's dues
              </p>

              <div className="mt-6 space-y-4">
                {settlements.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-8 text-center">
                    <div className="mb-3 text-3xl" aria-hidden="true">
                      {expenses.length === 0 ? "🤝" : "✓"}
                    </div>

                    <p className="font-medium text-slate-300">
                      {expenses.length === 0
                        ? "No settlements yet"
                        : "Everyone is settled up"}
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      {expenses.length === 0
                        ? "Add an expense to see suggested settlements here."
                        : "There are no outstanding payments in this group."}
                    </p>
                  </div>
                ) : (
                  settlements.map((settlement, index) => (
                    <div
                      key={`${settlement.from}-${settlement.to}-${index}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/[0.03] p-3 sm:gap-3 sm:p-4"
                    >
                      <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
                        <span className="break-words text-slate-300">
                          {settlement.from}
                        </span>

                        <span className="text-lime-300">→</span>

                        <span className="break-words text-slate-300">
                          {settlement.to}
                        </span>
                      </div>

                      <span className="shrink-0 font-semibold text-lime-300">
                        ₹{settlement.amount}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          {/* Members and expenses */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Members */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <h3 className="text-xl font-semibold">Members</h3>

              <p className="mt-1 text-sm text-slate-400">
                {members.length}{" "}
                {members.length === 1 ? "person" : "people"} in this group
              </p>

              <div className="mt-6 space-y-4">
                {members.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    No members yet.
                  </p>
                ) : (
                  members.map((member) => (
                    <div
                      key={member.id}
                      className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                    >
                      <p className="break-words font-medium">
                        {member.name}
                      </p>

                      <p className="break-all text-sm text-slate-500 sm:text-right">
                        {member.email}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h4 className="font-semibold">Add people</h4>

                <AddMembers
                  groupID={group.id}
                  onMemberAdded={(newMember) => {
                    setMembers((previousMembers) => [
                      ...previousMembers,
                      newMember,
                    ]);

                    refreshFinancials();
                  }}
                />
              </div>
            </section>

            {/* Expenses */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <h3 className="text-xl font-semibold">Expenses</h3>

              <p className="mt-1 text-sm text-slate-400">
                {expenses.length}{" "}
                {expenses.length === 1
                  ? "recorded expense"
                  : "recorded expenses"}
              </p>

              {expenseActionError && (
                <p
                  className="mt-4 rounded-lg border border-red-400/20 bg-red-400/[0.05] p-3 text-sm text-red-300"
                  role="alert"
                >
                  {expenseActionError}
                </p>
              )}

              <div className="mt-6 space-y-4">
                {expenses.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-8 text-center">
                    <div className="mb-3 text-3xl" aria-hidden="true">
                      🧾
                    </div>

                    <p className="font-medium text-slate-300">
                      No expenses yet
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      Start tracking shared expenses by adding your first one below.
                    </p>
                  </div>
                ) : (
                  expenses.map((expense) => (
                    <div
                      key={expense.id}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <button
                        type="button"
                        aria-expanded={expandedExpense === expense.id}
                        onClick={() => {
                          setExpandedExpense(
                            expandedExpense === expense.id
                              ? null
                              : expense.id
                          );
                          setExpenseActionError("");
                        }}
                        className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
                      >
                        <div className="min-w-0">
                          <p className="break-words font-medium">
                            {expense.description}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            Paid by {expense.paid_by_name}
                          </p>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="font-semibold text-lime-300">
                            ₹{expense.amount}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {expandedExpense === expense.id
                              ? "Hide details ↑"
                              : "View details ↓"}
                          </p>
                        </div>
                      </button>

                      {expandedExpense === expense.id && (
                        <div className="mt-4 border-t border-white/10 pt-4">
                          {editingExpense === expense.id ? (
                            <div>
                              <h4 className="mb-4 font-semibold text-slate-200">
                                Edit expense
                              </h4>

                              <form
                                onSubmit={(event) => {
                                  event.preventDefault();
                                  handleUpdateExpense(expense.id);
                                }}
                                className="space-y-4"
                              >
                                <div>
                                  <label
                                    htmlFor={`edit-description-${expense.id}`}
                                    className="mb-2 block text-sm text-slate-400"
                                  >
                                    Description
                                  </label>

                                  <input
                                    id={`edit-description-${expense.id}`}
                                    type="text"
                                    maxLength={100}
                                    required
                                    value={editDescription}
                                    onChange={(event) =>
                                      setEditDescription(event.target.value)
                                    }
                                    disabled={savingExpense}
                                    className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white outline-none transition focus:border-lime-300 disabled:opacity-50"
                                  />
                                </div>

                                <div>
                                  <label
                                    htmlFor={`edit-amount-${expense.id}`}
                                    className="mb-2 block text-sm text-slate-400"
                                  >
                                    Amount (₹)
                                  </label>

                                  <input
                                    id={`edit-amount-${expense.id}`}
                                    type="number"
                                    min="1"
                                    step="1"
                                    required
                                    value={editAmount}
                                    onChange={(event) =>
                                      setEditAmount(event.target.value)
                                    }
                                    disabled={savingExpense}
                                    className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white outline-none transition focus:border-lime-300 disabled:opacity-50"
                                  />
                                </div>

                                <div>
                                  <label
                                    htmlFor={`edit-payer-${expense.id}`}
                                    className="mb-2 block text-sm text-slate-400"
                                  >
                                    Paid by
                                  </label>

                                  <select
                                    id={`edit-payer-${expense.id}`}
                                    required
                                    value={editPaidBy}
                                    onChange={(event) =>
                                      setEditPaidBy(event.target.value)
                                    }
                                    disabled={savingExpense}
                                    className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white outline-none transition focus:border-lime-300 disabled:opacity-50"
                                  >
                                    <option value="" disabled>
                                      Select payer
                                    </option>

                                    {members.map((member) => (
                                      <option
                                        key={member.id}
                                        value={member.id}
                                        className="bg-slate-900"
                                      >
                                        {member.name}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                                  <button
                                    type="submit"
                                    disabled={savingExpense}
                                    className="rounded-full bg-lime-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-50"
                                  >
                                    {savingExpense ? "Saving..." : "Save changes"}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={cancelEditing}
                                    disabled={savingExpense}
                                    className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </form>
                            </div>
                          ) : (
                            <>
                              <p className="mb-3 text-sm font-semibold text-slate-300">
                                Individual shares
                              </p>

                              {!expense.splits ||
                              expense.splits.length === 0 ? (
                                <p className="text-sm text-slate-500">
                                  No split details available for this expense.
                                </p>
                              ) : (
                                <div className="space-y-3">
                                  {expense.splits.map((split) => (
                                    <div
                                      key={split.user_id}
                                      className="flex justify-between gap-3 text-sm"
                                    >
                                      <span className="break-words text-slate-400">
                                        {split.user_name}
                                      </span>

                                      <span className="shrink-0 font-medium">
                                        ₹{split.amount_owed}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-4">
                                <button
                                  type="button"
                                  onClick={() => startEditing(expense)}
                                  disabled={deletingExpense === expense.id}
                                  className="rounded-full border border-lime-300/30 px-4 py-2 text-sm font-semibold text-lime-300 transition hover:bg-lime-300/10 disabled:opacity-50"
                                >
                                  ✎ Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteExpense(expense.id)
                                  }
                                  disabled={deletingExpense === expense.id}
                                  className="rounded-full border border-red-400/30 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-400/10 disabled:opacity-50"
                                >
                                  {deletingExpense === expense.id
                                    ? "Deleting..."
                                    : "Delete"}
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h4 className="font-semibold">Add an expense</h4>

                <AddExpense
                  groupID={group.id}
                  members={members}
                  onExpenseAdded={(newExpense) => {
                    setExpenses((previousExpenses) => [
                      ...previousExpenses,
                      newExpense,
                    ]);

                    refreshFinancials();
                  }}
                />
              </div>
            </section>
          </div>
        </>
      )}
    </main>
  );
}

export default GroupDetails;
