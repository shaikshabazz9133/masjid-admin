"use client";

import { useState, useEffect, FormEvent } from "react";
import { Plus, Trash2, FileText, Share2, Eye, X } from "lucide-react";
import Header from "@/components/Header";
import Modal from "@/components/Modal";
import { useSidebarToggle } from "@/app/(dashboard)/layout";
import {
  getBills,
  addBill,
  deleteBill,
  formatCurrency,
  formatDate,
} from "@/lib/storage";
import type { Bill } from "@/lib/types";

const EMPTY_FORM = { title: "", amount: "", description: "", date: "" };

export default function BillsPage() {
  const toggle = useSidebarToggle();
  const [bills, setBills] = useState<Bill[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [previewBill, setPreviewBill] = useState<Bill | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  useEffect(() => {
    setBills(getBills());
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!form.title.trim()) {
      setFormError("Bill title is required.");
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
    const newBill = addBill({
      title: form.title.trim(),
      amount: Number(form.amount),
      description: form.description.trim(),
      date: form.date,
    });
    setBills((prev) => [newBill, ...prev]);
    setForm(EMPTY_FORM);
    setModalOpen(false);
    setSaving(false);
  }

  function handleDelete(id: string) {
    deleteBill(id);
    setBills((prev) => prev.filter((b) => b.id !== id));
    setDeleteTarget(null);
  }

  function shareViaWhatsApp(bill: Bill) {
    const text = encodeURIComponent(
      `📋 *Masjid Bill Details*\n\n` +
        `📌 *${bill.title}*\n` +
        `💷 Amount: £${bill.amount.toLocaleString()}\n` +
        `📅 Date: ${formatDate(bill.date)}\n` +
        (bill.description ? `📝 Description: ${bill.description}\n` : "") +
        `\n_Masjid Management System_`,
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }

  const totalBills = bills.reduce((s, b) => s + b.amount, 0);

  return (
    <div>
      <Header
        title="Bills Management"
        subtitle="Generate and share Masjid bills"
        onMenuToggle={toggle}
      />

      <div className="p-4 md:p-6 space-y-5">
        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="glass-card rounded-xl p-4">
            <p className="text-xs font-medium" style={{ color: "#64748b" }}>
              Total Bills
            </p>
            <p
              className="text-xl font-bold mt-0.5"
              style={{ color: "#f8fafc" }}
            >
              {bills.length}
            </p>
          </div>
          <div className="glass-card rounded-xl p-4">
            <p className="text-xs font-medium" style={{ color: "#64748b" }}>
              Total Amount
            </p>
            <p
              className="text-xl font-bold mt-0.5"
              style={{ color: "#ef4444" }}
            >
              {formatCurrency(totalBills)}
            </p>
          </div>
          <div className="glass-card rounded-xl p-4 col-span-2 md:col-span-1">
            <p className="text-xs font-medium" style={{ color: "#64748b" }}>
              Avg Bill
            </p>
            <p
              className="text-xl font-bold mt-0.5"
              style={{ color: "#3b82f6" }}
            >
              {bills.length
                ? formatCurrency(Math.round(totalBills / bills.length))
                : "£0"}
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm" style={{ color: "#475569" }}>
            {bills.length} bill{bills.length !== 1 ? "s" : ""} recorded
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary text-sm"
          >
            <Plus className="w-4 h-4" /> Create Bill
          </button>
        </div>

        {/* Bills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {bills.length === 0 && (
            <div className="col-span-full glass-card rounded-2xl p-12 text-center">
              <FileText
                className="w-12 h-12 mx-auto mb-3 opacity-30"
                style={{ color: "#64748b" }}
              />
              <p className="text-sm" style={{ color: "#475569" }}>
                No bills yet. Create your first bill!
              </p>
            </div>
          )}
          {bills.map((bill, i) => (
            <div
              key={bill.id}
              className="glass-card rounded-2xl overflow-hidden hover:border-slate-700/50 transition-all duration-300 group"
              style={{
                animation: `slideUp ${0.1 + i * 0.05}s ease-out forwards`,
                opacity: 0,
              }}
            >
              {/* Bill top accent */}
              <div
                className="h-1.5"
                style={{
                  background: "linear-gradient(90deg, #059669, #10b981)",
                }}
              />

              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "rgba(239,68,68,0.12)",
                        border: "1px solid rgba(239,68,68,0.2)",
                      }}
                    >
                      <FileText
                        className="w-4.5 h-4.5"
                        style={{
                          width: "18px",
                          height: "18px",
                          color: "#ef4444",
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="font-semibold text-sm truncate"
                        style={{ color: "#f8fafc" }}
                      >
                        {bill.title}
                      </p>
                      <p className="text-xs" style={{ color: "#475569" }}>
                        {formatDate(bill.date)}
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-lg font-bold flex-shrink-0"
                    style={{ color: "#ef4444" }}
                  >
                    £{bill.amount.toLocaleString()}
                  </p>
                </div>

                {bill.description && (
                  <p
                    className="text-xs mb-4 leading-relaxed"
                    style={{ color: "#64748b" }}
                  >
                    {bill.description}
                  </p>
                )}

                {/* Bill ID and actions */}
                <div
                  className="flex items-center justify-between pt-3"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <span
                    className="text-xs font-mono"
                    style={{ color: "#334155" }}
                  >
                    #{bill.id.slice(-6)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setPreviewBill(bill)}
                      className="p-1.5 rounded-lg transition-colors"
                      style={{ color: "#64748b" }}
                      title="Preview Bill"
                      onMouseEnter={(e) => {
                        (
                          e.currentTarget as HTMLButtonElement
                        ).style.background = "rgba(255,255,255,0.06)";
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#94a3b8";
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLButtonElement
                        ).style.background = "transparent";
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#64748b";
                      }}
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => shareViaWhatsApp(bill)}
                      className="p-1.5 rounded-lg transition-colors"
                      style={{ color: "#25d366" }}
                      title="Share on WhatsApp"
                      onMouseEnter={(e) => {
                        (
                          e.currentTarget as HTMLButtonElement
                        ).style.background = "rgba(37,211,102,0.1)";
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLButtonElement
                        ).style.background = "transparent";
                      }}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(bill.id)}
                      className="p-1.5 rounded-lg transition-colors"
                      style={{ color: "#ef4444" }}
                      title="Delete Bill"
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
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Bill Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setForm(EMPTY_FORM);
          setFormError("");
        }}
        title="Create New Bill"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              Bill Title *
            </label>
            <input
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="e.g. Electricity Bill – March"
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
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              placeholder="Additional notes about this bill…"
              className="input-field resize-none"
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
              className="btn-primary flex-1 justify-center"
            >
              {saving ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                  Saving…
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" /> Create Bill
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Bill Preview Modal */}
      <Modal
        open={!!previewBill}
        onClose={() => setPreviewBill(null)}
        title="Bill Preview"
        maxWidth="460px"
      >
        {previewBill && (
          <div>
            {/* Bill preview design */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "2px solid rgba(16,185,129,0.2)" }}
            >
              {/* Header strip */}
              <div
                className="p-5 text-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.08))",
                }}
              >
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                    <path
                      d="M20 2C18.5 2 17 4 17 6C17 8 18.5 9 20 10.5C21.5 9 23 8 23 6C23 4 21.5 2 20 2Z"
                      fill="#10b981"
                    />
                    <path
                      d="M13 11H27V14C27 14 25 16 20 16C15 16 13 14 13 14V11Z"
                      fill="#10b981"
                    />
                    <path
                      d="M4 24.5V36H15V28H19V36H21V28H25V36H36V24.5H4Z"
                      fill="#10b981"
                    />
                  </svg>
                </div>
                <h2 className="font-bold text-lg" style={{ color: "#f8fafc" }}>
                  Masjid Admin Panel
                </h2>
                <p className="text-xs" style={{ color: "#64748b" }}>
                  Official Bill / Receipt
                </p>
              </div>

              {/* Bill details */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Bill No.
                  </span>
                  <span
                    className="text-sm font-mono"
                    style={{ color: "#94a3b8" }}
                  >
                    #{previewBill.id.slice(-8).toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Date
                  </span>
                  <span className="text-sm" style={{ color: "#f8fafc" }}>
                    {formatDate(previewBill.date)}
                  </span>
                </div>

                <div
                  className="h-px"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                />

                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Bill Title
                  </span>
                  <p
                    className="text-base font-semibold mt-1"
                    style={{ color: "#f8fafc" }}
                  >
                    {previewBill.title}
                  </p>
                </div>

                {previewBill.description && (
                  <div>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "#64748b" }}
                    >
                      Description
                    </span>
                    <p className="text-sm mt-1" style={{ color: "#94a3b8" }}>
                      {previewBill.description}
                    </p>
                  </div>
                )}

                <div
                  className="flex items-center justify-between p-4 rounded-xl mt-2"
                  style={{
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.15)",
                  }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "#f8fafc" }}
                  >
                    TOTAL AMOUNT
                  </span>
                  <span
                    className="text-2xl font-bold"
                    style={{ color: "#ef4444" }}
                  >
                    £{previewBill.amount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div
                className="px-5 py-3 text-center text-xs"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderTop: "1px solid rgba(255,255,255,0.04)",
                  color: "#475569",
                }}
              >
                Generated by Masjid Management System
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setPreviewBill(null)}
                className="btn-secondary flex-1"
              >
                Close
              </button>
              <button
                onClick={() => shareViaWhatsApp(previewBill)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all"
                style={{
                  background: "rgba(37,211,102,0.15)",
                  color: "#25d366",
                  border: "1px solid rgba(37,211,102,0.3)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(37,211,102,0.25)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(37,211,102,0.15)";
                }}
              >
                <Share2 className="w-4 h-4" />
                Share via WhatsApp
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirm */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Delete"
        maxWidth="380px"
      >
        <p className="text-sm mb-5" style={{ color: "#94a3b8" }}>
          Delete this bill record? This action cannot be undone.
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
