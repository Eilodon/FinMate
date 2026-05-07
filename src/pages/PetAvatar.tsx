import { motion } from "motion/react";
import { Shield, Activity, Cat, Leaf } from "lucide-react";
import { getFinancialHealthScore } from "@/services/store";
import { AnimatedCat } from "@/components/AnimatedCat";

export default function PetAvatar() {
  const fhs = getFinancialHealthScore();

  return (
    <div className="space-y-8 pb-12">
      <header className="mb-2">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 bg-clip-text text-transparent tracking-tight flex items-center gap-2">
            "Hệ miễn dịch" Tài chính
          </h1>
          <p className="text-[var(--color-ink-muted)] mt-1.5 text-lg">
            Thú cưng số này phản chiếu sự tự chủ tài chính của bạn. Chăm sóc nó cũng chính là chăm sóc bạn.
          </p>
        </motion.div>
      </header>

      <motion.div 
        className="glass-panel rounded-[2.5rem] p-8 md:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Ambient background glowing orbs */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-green-300/30 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[var(--color-gold-light)]/30 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>

        <motion.div 
          className="w-56 h-56 bg-gradient-to-b from-white to-green-50/50 rounded-full flex items-center justify-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border-4 border-white mb-8 relative z-10 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <AnimatedCat state={fhs.petState} className="w-[120%] h-[120%] absolute pointer-events-none" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="absolute -bottom-4 bg-[var(--color-ink)] text-white px-5 py-2 rounded-xl text-xs font-bold font-mono tracking-widest shadow-xl border border-white/20 uppercase"
          >
            Sức Khỏe: Tuyệt Vời
          </motion.div>
        </motion.div>

        <h2 className="text-3xl font-black mb-3 text-gray-900 tracking-tight">Cân bằng hoàn hảo</h2>
        <p className="text-[var(--color-ink-muted)] text-base max-w-lg mx-auto mb-10 leading-relaxed">
          Thú cưng đang vui vẻ chơi đùa và theo dõi con trỏ chuột của bạn! Sức đề kháng tài chính tuần này rất tốt. Quỹ dự phòng ổn định và không có dấu hiệu "chảy máu" tài chính.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-4 relative z-10">
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-3xl flex items-start gap-5 text-left border border-white shadow-sm transition-all"
          >
            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-green-100 shadow-inner">
               <Shield className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg mb-1 tracking-tight">Sức bật rủi ro</p>
              <p className="text-sm text-gray-500 leading-relaxed">Khả năng hấp thụ các khoản chi đột xuất đang ở mức 85%. Khá an toàn.</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-3xl flex items-start gap-5 text-left border border-white shadow-sm transition-all"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-blue-100 shadow-inner">
               <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg mb-1 tracking-tight">Dòng máu ưu tiên</p>
              <p className="text-sm text-gray-500 leading-relaxed">Tỷ lệ chi tiêu duy trì ổn định quanh 60% tổng thu nhập.</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
      
      <motion.div 
        className="bg-gradient-to-br from-[#1a1c23] to-[#0c0d10] text-[#eae3d5] rounded-[2.5rem] p-8 md:p-12 text-center relative overflow-hidden shadow-2xl"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <Leaf className="w-8 h-8 mx-auto mb-6 text-[#c49a2a] opacity-80" />
        <p className="font-serif italic text-2xl md:text-3xl text-[#e6c875] mb-4 leading-relaxed max-w-2xl mx-auto">
          "Không có con số nào có thể định giá bạn. Đây là công cụ phục vụ tâm trí — không phải bản án áp đặt lên cuộc đời."
        </p>
        <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-mono mt-8">
          ZenB Biological Framework — Safe Space Declaration
        </p>
      </motion.div>

    </div>
  );
}
