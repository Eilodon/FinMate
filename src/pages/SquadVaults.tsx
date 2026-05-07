import { motion } from "motion/react";
import { Users, Lock, Target, TrendingUp, HandCoins } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function SquadVaults() {
  return (
    <div className="space-y-6">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
          Squad Vaults <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Social Finance</span>
        </h1>
        <p className="text-sm text-[var(--color-ink-muted)] mt-1">
          Hũ nhóm minh bạch. Quyền riêng tư tuyệt đối (ADR-A4).
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Active Vault */}
        <motion.div 
          className="glass-panel rounded-3xl p-6"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-bold text-lg">⛺ Tiền nhà chung</h2>
              <p className="text-sm text-gray-500">Khoa & Vân</p>
            </div>
            <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-indigo-600" />
            </div>
          </div>

          <div className="my-6">
            <div className="flex justify-between items-end mb-2">
              <span className="text-3xl font-bold">{formatCurrency(6000000)}</span>
              <span className="text-sm text-gray-500">Đích: {formatCurrency(8000000)}</span>
            </div>
            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-xs text-indigo-600 font-medium mt-2">Nhóm thiếu 25% — cùng bắt kịp!</p>
          </div>

          {/* Shapley-fair contribution */}
          <div className="bg-white/50 border border-white p-4 rounded-2xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Tỷ lệ đóng góp (Theo thu nhập)</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Khoa (71%)</span>
                <span className="text-sm font-semibold">{formatCurrency(5680000)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Vân (29%)</span>
                <span className="text-sm font-semibold">{formatCurrency(2320000)}</span>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 mt-3 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              Đề xuất công bằng dựa trên tổng thu nhập.
            </p>
          </div>
        </motion.div>

        {/* Privacy Info */}
        <motion.div 
          className="glass-panel rounded-3xl p-6 bg-yellow-50/30"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-yellow-700" />
          </div>
          <h2 className="font-bold text-lg mb-2">Quyền Riêng Tư (PDPL)</h2>
          <p className="text-sm text-gray-600 mb-4">
            Squad Vaults chỉ hiển thị:
          </p>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-center gap-2"><Target className="w-4 h-4 text-green-500" /> Tiến độ tổng hợp (%)</li>
            <li className="flex items-center gap-2"><HandCoins className="w-4 h-4 text-green-500" /> Số tiền góp vào quỹ chung</li>
            <li className="flex items-center gap-2 opacity-50"><Lock className="w-4 h-4 text-red-500" /> Lịch sử chi tiêu cá nhân (ẨN)</li>
          </ul>
          <div className="mt-8 pt-4 border-t border-black/5 text-xs text-gray-500 text-center">
            Bạn có thể rút quyền chia sẻ bất kỳ lúc nào.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
