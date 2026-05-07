import { motion } from "motion/react";
import { ArrowUpRight, ArrowDownRight, Sparkles, ChevronRight, Activity, CalendarHeart, Wallet } from "lucide-react";
import { getFinancialHealthScore, mockTransactions } from "@/services/store";
import { formatCurrency } from "@/lib/utils";
import { AnimatedCat } from "@/components/AnimatedCat";

export default function Dashboard() {
  const fhs = getFinancialHealthScore();
  
  const recentTransactions = mockTransactions.slice(0, 4);
  const income = 15000000;
  const expense = 4500000;
  
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 bg-clip-text text-transparent tracking-tight">Tổng quan tài chính</h1>
          <p className="text-[var(--color-ink-muted)] mt-1.5 text-lg">Chào Hà, hệ thống đang theo dõi 3 mục tiêu của bạn.</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-2xl border border-black/5 shadow-sm text-sm font-medium text-[var(--color-teal)] self-start md:self-end"
        >
          <div className="relative">
            <Activity className="w-4 h-4" />
            <span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
          </div>
          <span>Đã đồng bộ ngân hàng</span>
        </motion.div>
      </header>

      {/* Lịch Nghĩa Vụ Xã Hội (Seasonal Intelligence) */}
      <motion.div 
        className="relative overflow-hidden rounded-[2rem] p-6 md:p-8 bg-gradient-to-br from-orange-50 to-red-50/30 border border-orange-100/60 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
      >
        {/* Background graphic */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-orange-200/40 rounded-full blur-3xl opacity-50 pointer-events-none transition-transform duration-700 group-hover:scale-110"></div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 relative z-10 w-full">
          <div className="w-14 h-14 rounded-2xl bg-orange-100/80 backdrop-blur flex items-center justify-center flex-shrink-0 text-orange-600 shadow-inner">
            <CalendarHeart className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-bold text-lg text-orange-950">Lịch Nghĩa Vụ: Rằm tháng 7 (Sắp tới)</h3>
              <span className="hidden sm:inline-block text-[10px] font-mono px-2.5 py-1 bg-orange-200/70 text-orange-800 rounded-lg font-bold tracking-widest uppercase">
                Vietnam Alert
              </span>
            </div>
            <p className="text-orange-900/70 text-sm leading-relaxed max-w-xl">
              Khoảng 2 tuần nữa là Rằm. Theo thói quen năm ngoái, bạn thường chi tiền mua lễ và biếu gia đình. Hãy trích lập một quỹ nhỏ để không bị động nhé.
            </p>
          </div>
        </div>
        <button className="relative z-10 text-sm bg-white text-orange-700 px-6 py-3 rounded-xl border border-orange-200 shadow-sm font-bold tracking-wide hover:shadow-md hover:bg-orange-50 transition-all duration-300 w-full md:w-auto whitespace-nowrap active:scale-95">
          Lên Ngân Sách
        </button>
      </motion.div>

      {/* Bento Grid 2.0 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">
        
        {/* Core Balance Card */}
        <motion.div 
          className="col-span-1 md:col-span-8 glass-panel rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12 pointer-events-none">
            <Wallet className="w-32 h-32" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center">
                <span className="text-sm font-bold">💎</span>
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-ink-muted)]">Số dư lõi</p>
            </div>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight">{formatCurrency(income - expense)}</h2>
          </div>

          <div className="flex max-w-md gap-4 mt-12 bg-white/40 p-2 rounded-2xl border border-white/50 backdrop-blur-sm">
            <div className="flex-1 bg-white rounded-xl p-4 shadow-sm border border-black/5 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-ink-muted)] mb-2 uppercase tracking-wider">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <ArrowDownRight className="w-3 h-3" />
                </div>
                Thu nhập
              </div>
              <p className="font-bold text-xl">{formatCurrency(income)}</p>
            </div>
            <div className="flex-1 bg-white rounded-xl p-4 shadow-sm border border-black/5 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-ink-muted)] mb-2 uppercase tracking-wider">
                <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
                Chi tiêu
              </div>
              <p className="font-bold text-xl">{formatCurrency(expense)}</p>
            </div>
          </div>
        </motion.div>

        {/* Pet / FHS Status */}
        <motion.div 
          className="col-span-1 md:col-span-4 glass-panel rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-white/80 to-[var(--color-gold)]/10 border-white relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        >
          {/* Decorative burst */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/60 via-transparent to-transparent opacity-60"></div>
          
          <div className="w-36 h-36 bg-gradient-to-b from-white to-gray-50 rounded-full flex items-center justify-center shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-white/80 mb-6 relative p-4 z-10 transition-transform duration-500 hover:scale-105 active:scale-95 cursor-pointer">
            <AnimatedCat state={fhs.petState} className="w-full h-full" />
            <motion.div 
              className="absolute top-2 right-2 w-5 h-5 bg-green-400 rounded-full border-[3px] border-white shadow-sm"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            ></motion.div>
          </div>
          <h3 className="font-bold text-2xl mb-2 tracking-tight">Thú cưng vui vẻ</h3>
          <p className="text-sm font-medium text-[var(--color-ink-light)] opacity-80">Sức khoẻ tài chính tuần này của bạn đang ở mức tuyệt vời.</p>
        </motion.div>

        {/* AI Insight (Likeable but strictly guarded AI advice) */}
        <motion.div 
          className="col-span-1 md:col-span-6 glass-panel rounded-[2.5rem] p-8 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 border-indigo-100/50 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
        >
          <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
            <Sparkles className="w-48 h-48" />
          </div>

          <div className="flex flex-col h-full justify-between relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-200">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-indigo-950">Gợi ý từ AI ⚡</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded border border-indigo-200">TỰ ĐỘNG PHÂN TÍCH</span>
                </div>
              </div>
              <p className="text-indigo-950/80 text-lg leading-relaxed font-medium mb-6">
                {fhs.narrative}
              </p>
            </div>
            <div className="text-[11px] text-indigo-900/40 font-mono uppercase tracking-widest mt-auto border-t border-indigo-100 pt-4">
              CHUYÊN VIÊN ẢO • KHÔNG PHẢI LỜI KHUYÊN PHÁP LÝ TÀI CHÍNH
            </div>
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div 
          className="col-span-1 md:col-span-6 glass-panel rounded-[2.5rem] p-8 flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                <Activity className="w-5 h-5 text-gray-500" />
              </div>
              <h3 className="font-bold text-xl tracking-tight">Giao dịch gần đây</h3>
            </div>
            <button className="text-sm bg-white border border-gray-200 px-4 py-2 rounded-full font-bold hover:bg-gray-50 transition-colors flex items-center gap-1 shadow-sm">
              Tất cả <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          
          <div className="space-y-2 flex-grow">
            {recentTransactions.map((tx, idx) => (
              <motion.div 
                key={tx.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.7 + (idx * 0.1) }}
                className="flex items-center justify-between p-3.5 hover:bg-white rounded-2xl transition-all cursor-pointer group hover:shadow-sm border border-transparent hover:border-black/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-xl shadow-inner group-hover:scale-105 transition-transform duration-300">
                    {tx.isSocialObligation ? '💝' : tx.amount > 0 ? '💰' : '☕'}
                  </div>
                  <div>
                    <p className="font-bold text-[15px]">{tx.merchant}</p>
                    <p className="text-xs text-[var(--color-ink-muted)] flex items-center gap-2 mt-0.5">
                      {tx.category}
                      {tx.isSocialObligation && (
                        <span className="bg-orange-100/50 text-orange-700 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide border border-orange-100">XÃ HỘI</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-black text-[15px] ${tx.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
                    {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                  </p>
                  <p className="text-[11px] text-gray-400 font-medium mt-1">12:30 hôm nay</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      
    </div>
  );
}
