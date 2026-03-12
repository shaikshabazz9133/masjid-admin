"use client";

import { useState, useEffect, FormEvent } from "react";
import {
  Plus,
  Search,
  Trash2,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  HeartHandshake,
} from "lucide-react";
import Header from "@/components/Header";
import Modal from "@/components/Modal";
import { useSidebarToggle } from "@/app/(dashboard)/layout";
import {
  getDonations,
  addDonation,
  deleteDonation,
  formatCurrency,
  formatDate,
  getPurposeBadgeClass,
  getPurposeLabel,
} from "@/lib/storage";
import type { Donation } from "@/lib/types";

type SortField = "donorName" | "amount" | "date" | "purpose";
type SortDir = "asc" | "desc";

const PURPOSES: Donation["purpose"][] = [
  "general",
  "ramadan",
  "friday",
  "special",
];
const PAGE_SIZE = 8;

const EMPTY_FORM = {
  donorName: "",
  amount: "",
  address: "",
  date: "",
  purpose: "general" as Donation["purpose"],
};

export default function DonationsPage() {
  const toggle = useSidebarToggle();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [search, setSearch] = useState("");
  const [filterPurpose, setFilterPurpose] = useState<
    "all" | Donation["purpose"]
  >("all");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  useEffect(() => {
    setDonations(getDonations());
  }, []);

  /* ── Filtering & sorting ── */
  const filtered = donations
    .filter((d) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        d.donorName.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q);
      const matchPurpose =
        filterPurpose === "all" || d.purpose === filterPurpose;
      return matchSearch && matchPurpose;
    })
    .sort((a, b) => {
      let diff = 0;
      if (sortField === "amount") diff = a.amount - b.amount;
      else if (sortField === "date") diff = a.date.localeCompare(b.date);
      else if (sortField === "donorName")
        diff = a.donorName.localeCompare(b.donorName);
      else if (sortField === "purpose")
        diff = a.purpose.localeCompare(b.purpose);
      return sortDir === "asc" ? diff : -diff;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalAmount = filtered.reduce((s, d) => s + d.amount, 0);

  function handleSort(field: SortField) {
    if (field === sortField) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortField(field);
      setSortDir("desc");
    }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (field !== sortField)
      return <ChevronsUpDown className="w-3 h-3 opacity-40" />;
    return sortDir === "asc" ? (
      <ChevronUp
        className="w-3 h-3 text-emerald-400"
        style={{ color: "#10b981" }}
      />
    ) : (
      <ChevronDown
        className="w-3 h-3 text-emerald-400"
        style={{ color: "#10b981" }}
      />
    );
  }

  /* ── Form submission ── */
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!form.donorName.trim()) {
      setFormError("Donor name is required.");
      return;
    }
    if (
      !form.amount ||
      isNaN(Number(form.amount)) ||
      Number(form.amount) <= 0
    ) {
      setFormError("Enter a valid amount.");
      return;
    }
    if (!form.date) {
      setFormError("Please select a date.");
      return;
    }

    setSaving(true);
    await new Promise((r) => setTimeout(r, 400));

    const newDonation = addDonation({
      donorName: form.donorName.trim(),
      amount: Number(form.amount),
      address: form.address.trim(),
      date: form.date,
      purpose: form.purpose,
    });

    setDonations((prev) => [newDonation, ...prev]);
    setForm(EMPTY_FORM);
    setModalOpen(false);
    setSaving(false);
  }

  function handleDelete(id: string) {
    deleteDonation(id);
    setDonations((prev) => prev.filter((d) => d.id !== id));
    setDeleteTarget(null);
  }

  return (
    <div>
      <Header
        title="Donations"
        subtitle="Track and manage all Masjid donations"
        onMenuToggle={toggle}
      />

      <div className="p-4 md:p-6 space-y-5">
        {/* Summary bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            {
              label: "Total",
              count: donations.length,
              amount: donations.reduce((s, d) => s + d.amount, 0),
              color: "#10b981",
            },
            {
              label: "General",
              count: donations.filter((d) => d.purpose === "general").length,
              amount: donations
                .filter((d) => d.purpose === "general")
                .reduce((s, d) => s + d.amount, 0),
              color: "#10b981",
            },
            {
              label: "Ramadan",
              count: donations.filter((d) => d.purpose === "ramadan").length,
              amount: donations
                .filter((d) => d.purpose === "ramadan")
                .reduce((s, d) => s + d.amount, 0),
              color: "#f59e0b",
            },
            {
              label: "Jumu'ah",
              count: donations.filter((d) => d.purpose === "friday").length,
              amount: donations
                .filter((d) => d.purpose === "friday")
                .reduce((s, d) => s + d.amount, 0),
              color: "#3b82f6",
            },
          ].map((s, i) => (
            <div key={i} className="glass-card rounded-xl p-3 md:p-4">
              <p className="text-xs font-medium" style={{ color: "#64748b" }}>
                {s.label}
              </p>
              <p
                className="text-lg font-bold mt-0.5"
                style={{ color: s.color }}
              >
                £{s.amount.toLocaleString()}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#475569" }}>
                {s.count} donation{s.count !== 1 ? "s" : ""}
              </p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            {/* Search */}
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
                style={{ color: "#475569" }}
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search donors…"
                className="input-field pl-9 w-full sm:w-56"
              />
            </div>
            {/* Filter */}
            <select
              value={filterPurpose}
              onChange={(e) => {
                setFilterPurpose(e.target.value as typeof filterPurpose);
                setPage(1);
              }}
              className="input-field w-full sm:w-auto"
            >
              <option value="all">All Purposes</option>
              {PURPOSES.map((p) => (
                <option key={p} value={p}>
                  {getPurposeLabel(p)}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary flex-shrink-0 text-sm"
          >
            <Plus className="w-4 h-4" /> Add Donation
          </button>
        </div>

        {/* Results info */}
        {(search || filterPurpose !== "all") && (
          <p className="text-xs" style={{ color: "#475569" }}>
            Showing {filtered.length} result{filtered.length !== 1 ? "s" : ""} ·
            Total:{" "}
            <span style={{ color: "#10b981" }}>
              {formatCurrency(totalAmount)}
            </span>
          </p>
        )}

        {/* Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  {(
                    ["donorName", "amount", "date", "purpose"] as SortField[]
                  ).map((field) => (
                    <th
                      key={field}
                      className="cursor-pointer select-none"
                      onClick={() => handleSort(field)}
                    >
                      <span className="flex items-center gap-1">
                        {field === "donorName"
                          ? "Donor"
                          : field.charAt(0).toUpperCase() + field.slice(1)}
                        <SortIcon field={field} />
                      </span>
                    </th>
                  ))}
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pageData.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-8"
                      style={{ color: "#475569" }}
                    >
                      No donations found
                    </td>
                  </tr>
                )}
                {pageData.map((d) => (
                  <tr key={d.id}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{
                            background: "rgba(16,185,129,0.15)",
                            color: "#10b981",
                          }}
                        >
                          {d.donorName.charAt(0)}
                        </div>
                        <span style={{ color: "#f0f0f0" }}>{d.donorName}</span>
                      </div>
                    </td>
                    <td>
                      <span
                        className="font-semibold"
                        style={{ color: "#10b981" }}
                      >
                        {formatCurrency(d.amount)}
                      </span>
                    </td>
                    <td>{formatDate(d.date)}</td>
                    <td>
                      <span
                        className={`badge ${getPurposeBadgeClass(d.purpose)}`}
                      >
                        {getPurposeLabel(d.purpose)}
                      </span>
                    </td>
                    <td
                      className="text-xs max-w-36 truncate"
                      style={{ color: "#64748b" }}
                    >
                      {d.address || "—"}
                    </td>
                    <td>
                      <button
                        onClick={() => setDeleteTarget(d.id)}
                        className="p-1.5 rounded-lg transition-colors"
                        style={{ color: "#ef4444" }}
                        onMouseEnter={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.background = "rgba(239,68,68,0.1)";
                        }}
                        onMouseLeave={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.background = "transparent";
                        }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div
              className="flex items-center justify-between px-4 py-3 border-t"
              style={{ borderColor: "rgba(255,255,255,0.04)" }}
            >
              <p className="text-xs" style={{ color: "#475569" }}>
                Page {page} of {totalPages} · {filtered.length} records
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-2.5 py-1 rounded-lg text-xs transition-colors disabled:opacity-40"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    color: "#94a3b8",
                  }}
                >
                  Prev
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const p = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
                  return (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className="w-7 h-7 rounded-lg text-xs transition-colors"
                      style={{
                        background:
                          p === page ? "#059669" : "rgba(255,255,255,0.05)",
                        color: p === page ? "white" : "#94a3b8",
                      }}
                    >
                      {p}
                    </button>
                  );
                })}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-2.5 py-1 rounded-lg text-xs transition-colors disabled:opacity-40"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    color: "#94a3b8",
                  }}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Donation Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setForm(EMPTY_FORM);
          setFormError("");
        }}
        title="Add New Donation"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                Donor Name *
              </label>
              <input
                value={form.donorName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, donorName: e.target.value }))
                }
                placeholder="Full name"
                className="input-field"
              />
            </div>
            <div>
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                Amount (£) *
              </label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={(e) =>
                  setForm((f) => ({ ...f, amount: e.target.value }))
                }
                placeholder="0.00"
                className="input-field"
              />
            </div>
            <div>
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                Date *
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm((f) => ({ ...f, date: e.target.value }))
                }
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                Address
              </label>
              <input
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
                placeholder="Donor's address"
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                Purpose
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PURPOSES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, purpose: p }))}
                    className="py-2 px-3 rounded-xl text-sm font-medium transition-all"
                    style={{
                      background:
                        form.purpose === p
                          ? "rgba(16,185,129,0.2)"
                          : "rgba(255,255,255,0.04)",
                      border:
                        form.purpose === p
                          ? "1px solid rgba(16,185,129,0.4)"
                          : "1px solid rgba(255,255,255,0.06)",
                      color: form.purpose === p ? "#10b981" : "#64748b",
                    }}
                  >
                    {getPurposeLabel(p)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {formError && (
            <p
              className="text-sm p-2.5 rounded-lg"
              style={{
                background: "rgba(239,68,68,0.1)",
                color: "#f87171",
                border: "1px solid rgba(239,68,68,0.2)",
              }}
            >
              {formError}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                setForm(EMPTY_FORM);
              }}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary flex-1 justify-center"
            >
              {saving ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                  Saving…
                </>
              ) : (
                <>
                  <HeartHandshake className="w-4 h-4" /> Add Donation
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirm modal */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Delete"
        maxWidth="380px"
      >
        <p className="text-sm mb-5" style={{ color: "#94a3b8" }}>
          Are you sure you want to delete this donation? This action cannot be
          undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setDeleteTarget(null)}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={() => deleteTarget && handleDelete(deleteTarget)}
            className="btn-danger flex-1 flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
