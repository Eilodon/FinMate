import { useState } from "react";
import { X, Receipt, ScanLine, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface ManualEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ManualEntryModal({ isOpen, onClose }: ManualEntryModalProps) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden"
        >
          <div className="p-6 pb-4 border-b border-black/5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[var(--color-ink)]">Ghi chép giao dịch</h2>
              <p className="text-xs text-[var(--color-ink-muted)] mt-1 flex items-center gap-1">
                Ngân hàng đang ngủ trưa 😴, chúng ta làm thủ công nhé!
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 transition-colors"
            >
              <X className="w-5 h-5 text-[var(--color-ink-muted)]" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)] mb-2 block">
                Số tiền (VND)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  className="w-full text-3xl font-bold bg-transparent border-none text-[var(--color-ink)] placeholder-black/20 outline-none pb-2 border-b-2 border-black/5 focus:border-[var(--color-teal)] transition-colors"
                />
                <span className="absolute right-0 bottom-3 text-lg font-bold text-[var(--color-ink-muted)]">
                  đ
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)] mb-2 block">
                Diễn giải nhanh
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="VD: Cà phê Phê La..."
                className="w-full bg-black/5 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[var(--color-teal)]/30 outline-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-[var(--color-teal)] text-white font-medium py-3 rounded-xl hover:opacity-90 transition-opacity">
                <Wand2 className="w-4 h-4" />
                <span>AI Phân loại</span>
              </button>

              <button className="flex-1 flex items-center justify-center gap-2 bg-purple-50 text-purple-700 font-medium py-3 rounded-xl hover:bg-purple-100 transition-colors border border-purple-100">
                <ScanLine className="w-4 h-4" />
                <span>Quét hóa đơn</span>
              </button>
            </div>
            
            <p className="text-[10px] text-center text-[var(--color-ink-muted)] mt-4">
              Local-first: Dữ liệu này chỉ lưu trên máy bạn (ADR-T04).
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
