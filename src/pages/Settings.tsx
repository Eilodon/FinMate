import { ShieldCheck, Heart, Moon, ShieldAlert, BadgeCheck } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
          Cài đặt & Sức khỏe Tâm lý
        </h1>
        <p className="text-sm text-[var(--color-ink-muted)] mt-1">
          Hệ thống bảo vệ (Psychological Safety Net) - ADR-C11
        </p>
      </header>

      {/* Safe Space Declaration */}
      <div className="bg-[var(--color-ink)] text-white rounded-3xl p-6 text-center shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-gold)]/10 rounded-full blur-3xl"></div>
        <p className="font-serif italic text-lg text-[var(--color-gold-light)] mb-3 relative z-10">
          "Không có con số nào có thể định giá bạn. Đây là công cụ — không phải bản án."
        </p>
        <p className="text-[10px] opacity-70 uppercase tracking-widest font-mono relative z-10">
          Safe Financial Space Declaration
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tier Architecture & Privacy */}
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4 border-b border-black/5 pb-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="font-bold">Trạng thái Quyền Riêng Tư</h2>
              <p className="text-xs text-[var(--color-ink-muted)]">ADR-FINAL-03 Privacy Tier</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-green-50/50 border border-green-100 p-4 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-green-800">Tier 1: Max Privacy</span>
                <BadgeCheck className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-xs text-green-700/80 leading-relaxed">
                Phát hiện thiết bị có RAM {">"} 4GB. Mô hình AI Gemma 3 2B đang chạy hoàn toàn On-Device cục bộ.
              </p>
              <ul className="text-[11px] text-green-700/70 mt-3 space-y-1 ml-4 list-disc">
                <li>100% dữ liệu không rời khỏi điện thoại (Zero Cloud).</li>
                <li>Mã hóa cục bộ bằng SQLCipher.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Psychological Settings */}
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4 border-b border-black/5 pb-4">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-pink-600" />
            </div>
            <div>
              <h2 className="font-bold">Hành vi Ứng dụng</h2>
              <p className="text-xs text-[var(--color-ink-muted)]">Therapeutic Settings</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {/* Gentle Mode */}
            <div className="flex items-start gap-4">
              <input type="checkbox" defaultChecked className="mt-1 w-4 h-4 text-[var(--color-teal)] focus:ring-[var(--color-teal)] border-gray-300 rounded" />
              <div>
                <p className="text-sm font-semibold text-[var(--color-ink)]">Chế độ Thấu hiểu (Gentle Mode)</p>
                <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed mt-1">
                  Ẩn các màu sắc cảnh báo đỏ (red alerts) trong 30 ngày đầu. AI giao tiếp nhẹ nhàng, không phán xét đối với việc vung tay quá trán.
                </p>
              </div>
            </div>

            <hr className="border-black/5" />

            {/* App Break */}
            <div className="flex items-start gap-4">
              <div className="mt-1 w-5 h-5 bg-indigo-100 rounded flex items-center justify-center">
                <Moon className="w-3 h-3 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-ink)]">Nghỉ ngơi Tài chính (App Break)</p>
                <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed mt-1 mb-2">
                  Tắt toàn bộ thông báo và cảnh báo cảm xúc (nudges) trong một thời gian để tránh quá tải tâm lý.
                </p>
                <button className="text-[10px] font-bold uppercase tracking-wider bg-black/5 px-3 py-1.5 rounded-lg hover:bg-black/10 transition-colors">
                  Kích hoạt 7 ngày
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Crisis Protocol Stub */}
        <div className="glass-panel col-span-1 md:col-span-2 rounded-3xl p-6 bg-orange-50/30 border border-orange-100">
           <div className="flex items-start gap-4">
             <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
               <ShieldAlert className="w-5 h-5 text-orange-600" />
             </div>
             <div>
               <h2 className="font-bold text-orange-900 mb-1">Financial Crisis Protocol (Đang trực)</h2>
               <p className="text-xs text-orange-800/80 leading-relaxed mb-3">
                 Hệ thống phát hiện lo âu rà soát theo thời gian thực (Level 1: Anxiety Detection). FinMate sẽ chủ động can thiệp bằng thông điệp hỗ trợ nếu nhận thấy dấu hiệu kiểm tra số dư liên tục lúc nửa đêm.
               </p>
               <button className="text-[11px] font-medium bg-white border border-orange-200 text-orange-700 px-3 py-1.5 rounded-lg">
                 Xem các đường dây nóng hỗ trợ tâm lý
               </button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
