import { useState } from "react";
import { motion } from "motion/react";
import { mockTransactions } from "@/services/store";
import { formatCurrency, cn } from "@/lib/utils";
import { Search, Filter } from "lucide-react";

export default function Transactions() {
  const [filter, setFilter] = useState<'all' | 'expense' | 'income' | 'social'>('all');

  const filteredTx = mockTransactions.filter(tx => {
    if (filter === 'expense') return tx.amount < 0;
    if (filter === 'income') return tx.amount > 0;
    if (filter === 'social') return tx.isSocialObligation;
    return true;
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-bold">Lịch sử giao dịch</h1>
        <p className="text-[var(--color-ink-muted)]">Local-first: Dữ liệu của bạn được an toàn trên thiết bị.</p>
      </header>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'all', label: 'Tất cả' },
          { id: 'expense', label: 'Chi tiêu' },
          { id: 'income', label: 'Thu nhập' },
          { id: 'social', label: 'Nghĩa vụ XH' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border",
              filter === f.id
                ? "bg-[var(--color-ink)] text-white border-[var(--color-ink)]"
                : "bg-white text-[var(--color-ink-muted)] border-black/5 hover:bg-gray-50"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div 
        className="glass-panel rounded-3xl p-2 md:p-6"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="space-y-2 md:space-y-4">
          {filteredTx.map(tx => (
            <div key={tx.id} className="flex items-center justify-between p-3 md:p-4 bg-white/40 rounded-2xl border border-white/60 hover:bg-white/80 transition-colors">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 flex items-center justify-center text-lg shadow-inner">
                    {tx.isSocialObligation ? '💝' : tx.amount > 0 ? '💰' : '☕'}
                  </div>
                  <div>
                    <p className="font-semibold text-sm md:text-base">{tx.merchant}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-[var(--color-ink-muted)]">{tx.category}</span>
                      {tx.isSocialObligation && (
                        <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded text-[9px] uppercase tracking-wider font-bold">Quan Trọng</span>
                      )}
                    </div>
                  </div>
              </div>
              <div className="text-right">
                 <p className={cn(
                   "font-bold text-sm md:text-base", 
                   tx.amount > 0 ? "text-green-600" : ""
                  )}>
                   {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                 </p>
              </div>
            </div>
          ))}
          {filteredTx.length === 0 && (
            <div className="p-8 text-center text-gray-400">Không tìm thấy giao dịch.</div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
