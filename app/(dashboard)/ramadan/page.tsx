"use client";

import { useState, useEffect, FormEvent } from "react";
import {
  Plus,
  Search,
  Trash2,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Moon,
  Star,
} from "lucide-react";
import Header from "@/components/Header";
import Modal from "@/components/Modal";
import { useSidebarToggle } from "@/app/(dashboard)/layout";
import {
  getRamadanDonations,
  addRamadanDonation,
  deleteRamadanDonation,
  formatCurrency,
  formatDate,
} from "@/lib/storage";
import type { RamadanDonation } from "@/lib/types";

type SortField = "name" | "amount" | "date";
type SortDir = "asc" | "desc";
const PAGE_SIZE = 8;
const EMPTY_FORM = { name: "", amount: "", address: "", date: "" };

export default function RamadanPage() {
  const toggle = useSidebarToggle();
  const [donations, setDonations] = useState<RamadanDonation[]>([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  useEffect(() => {
    setDonations(getRamadanDonations());
  }, []);

  const filtered = donations
    .filter((d) => {
      const q = search.toLowerCase();
      return (
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      let diff = 0;
      if (sortField === "amount") diff = a.amount - b.amount;
      else if (sortField === "date") diff = a.date.localeCompare(b.date);
      else diff = a.name.localeCompare(b.name);
      return sortDir === "asc" ? diff : -diff;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalAmount = donations.reduce((s, d) => s + d.amount, 0);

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
      <ChevronUp className="w-3 h-3" style={{ color: "#f59e0b" }} />
    ) : (
      <ChevronDown className="w-3 h-3" style={{ color: "#f59e0b" }} />
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!form.name.trim()) {
      setFormError("Name is required.");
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
    const newItem = addRamadanDonation({
      name: form.name.trim(),
      amount: Number(form.amount),
      address: form.address.trim(),
      date: form.date,
    });
    setDonations((prev) => [newItem, ...prev]);
    setForm(EMPTY_FORM);
    setModalOpen(false);
    setSaving(false);
  }

  function handleDelete(id: string) {
    deleteRamadanDonation(id);
    setDonations((prev) => prev.filter((d) => d.id !== id));
    setDeleteTarget(null);
  }

  return (
    <div>
      <Header
        title="Ramadan Collections"
        subtitle="Special Ramadan donation tracker"
        onMenuToggle={toggle}
      />

      <div className="p-4 md:p-6 space-y-5">
        {/* Ramadan banner */}
        <div
          className="rounded-2xl p-5 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(180,83,9,0.08) 100%)",
            border: "1px solid rgba(245,158,11,0.25)",
          }}
        >
          {/* Decorative stars */}
          {[...Array(6)].map((_, i) => (
            <Star
              key={i}
              className="absolute"
              style={{
                width: "10px",
                height: "10px",
                color: "rgba(245,158,11,0.3)",
                top: `${20 + i * 12}%`,
                right: `${5 + i * 3}%`,
                animation: `twinkle ${2 + i * 0.5}s ease-in-out infinite`,
              }}
              fill="rgba(245,158,11,0.3)"
            />
          ))}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(245,158,11,0.2)",
                  border: "1px solid rgba(245,158,11,0.3)",
                }}
              >
                <Moon className="w-7 h-7" style={{ color: "#f59e0b" }} />
              </div>
              <div>
                <h2 className="font-bold text-lg" style={{ color: "#fbbf24" }}>
                  Ramadan 1447
                </h2>
                <p className="text-sm" style={{ color: "#92400e" }}>
                  رمضان مبارك — Blessed Ramadan
                </p>
              </div>
            </div>
            <div className="sm:text-right">
              <p
                className="text-xs font-medium uppercase tracking-wider mb-1"
                style={{ color: "#b45309" }}
              >
                Total Collected
              </p>
              <p className="text-2xl font-bold" style={{ color: "#f59e0b" }}>
                {formatCurrency(totalAmount)}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#92400e" }}>
                {donations.length} donors
              </p>
            </div>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            {
              label: "Total Donors",
              value: donations.length.toString(),
              color: "#f59e0b",
            },
            {
              label: "Total Amount",
              value: `£${totalAmount.toLocaleString()}`,
              color: "#10b981",
            },
            {
              label: "Avg Donation",
              value: donations.length
                ? `£${Math.round(totalAmount / donations.length).toLocaleString()}`
                : "£0",
              color: "#3b82f6",
            },
            {
              label: "Highest",
              value: donations.length
                ? `£${Math.max(...donations.map((d) => d.amount)).toLocaleString()}`
                : "£0",
              color: "#8b5cf6",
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
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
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
              className="input-field pl-9 w-full sm:w-64"
            />
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="btn-gold flex-shrink-0 text-sm"
          >
            <Plus className="w-4 h-4" /> Add Ramadan Donor
          </button>
        </div>

        {/* Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th
                    className="cursor-pointer"
                    onClick={() => handleSort("name")}
                  >
                    <span className="flex items-center gap-1">
                      Name <SortIcon field="name" />
                    </span>
                  </th>
                  <th
                    className="cursor-pointer"
                    onClick={() => handleSort("amount")}
                  >
                    <span className="flex items-center gap-1">
                      Amount <SortIcon field="amount" />
                    </span>
                  </th>
                  <th
                    className="cursor-pointer"
                    onClick={() => handleSort("date")}
                  >
                    <span className="flex items-center gap-1">
                      Date <SortIcon field="date" />
                    </span>
                  </th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pageData.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-8"
                      style={{ color: "#475569" }}
                    >
                      No Ramadan donations found
                    </td>
                  </tr>
                )}
                {pageData.map((d, i) => (
                  <tr
                    key={d.id}
                    style={{
                      animation: `slideUp ${0.05 * i}s ease-out forwards`,
                      opacity: 1,
                    }}
                  >
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{
                            background: "rgba(245,158,11,0.15)",
                            color: "#f59e0b",
                          }}
                        >
                          {d.name.charAt(0)}
                        </div>
                        <span style={{ color: "#f0f0f0" }}>{d.name}</span>
                      </div>
                    </td>
                    <td>
                      <span
                        className="font-semibold"
                        style={{ color: "#f59e0b" }}
                      >
                        {formatCurrency(d.amount)}
                      </span>
                    </td>
                    <td>{formatDate(d.date)}</td>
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
              {pageData.length > 0 && (
                <tfoot>
                  <tr style={{ borderTop: "2px solid rgba(245,158,11,0.2)" }}>
                    <td className="font-bold py-3" style={{ color: "#f8fafc" }}>
                      Total ({filtered.length})
                    </td>
                    <td className="font-bold py-3" style={{ color: "#f59e0b" }}>
                      {formatCurrency(
                        filtered.reduce((s, d) => s + d.amount, 0),
                      )}
                    </td>
                    <td colSpan={3} />
                  </tr>
                </tfoot>
              )}
            </table>
          </div>

          {totalPages > 1 && (
            <div
              className="flex items-center justify-between px-4 py-3 border-t"
              style={{ borderColor: "rgba(255,255,255,0.04)" }}
            >
              <p className="text-xs" style={{ color: "#475569" }}>
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-2.5 py-1 rounded-lg text-xs disabled:opacity-40"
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
                      className="w-7 h-7 rounded-lg text-xs"
                      style={{
                        background:
                          p === page ? "#d97706" : "rgba(255,255,255,0.05)",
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
                  className="px-2.5 py-1 rounded-lg text-xs disabled:opacity-40"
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

      {/* Add Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setForm(EMPTY_FORM);
          setFormError("");
        }}
        title="Add Ramadan Donor"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              Donor Name *
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Full name"
              className="input-field"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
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
          </div>
          <div>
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
              className="btn-gold flex-1 justify-center"
            >
              {saving ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                  Saving…
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" /> Add Donor
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirm */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Delete"
        maxWidth="380px"
      >
        <p className="text-sm mb-5" style={{ color: "#94a3b8" }}>
          Delete this Ramadan donation record? This cannot be undone.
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
