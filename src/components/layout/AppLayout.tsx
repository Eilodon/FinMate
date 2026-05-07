import { Link, Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Wallet, Cat, MessageSquareHeart, Users, Settings as SettingsIcon, Plus } from "lucide-react";
import { useState } from "react";
import { ManualEntryModal } from "../ManualEntryModal";
import { motion, AnimatePresence } from "motion/react";

export function AppLayout() {
  const location = useLocation();
  const [isManualEntryOpen, setIsManualEntryOpen] = useState(false);

  const navItems = [
    { name: "Tổng quan", icon: LayoutDashboard, path: "/" },
    { name: "Giao dịch", icon: Wallet, path: "/transactions" },
    { name: "Thú cưng", icon: Cat, path: "/pet" },
    { name: "Người Bạn AI", icon: MessageSquareHeart, path: "/companion" },
    { name: "Squad Vaults", icon: Users, path: "/squad" },
    { name: "Cài đặt & Tâm lý", icon: SettingsIcon, path: "/settings" },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f8f6f2] relative selection:bg-[var(--color-teal)] selection:text-white">
      {/* Background ambient light */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--color-teal)]/5 rounded-full blur-[100px]" />
      </div>

      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 lg:w-72 border-r border-[#eae3d5] bg-white/60 p-6 space-y-8 backdrop-blur-3xl z-10">
        <div className="font-heading font-black text-3xl tracking-tighter text-gray-900 flex items-center gap-2 px-2 mt-4">
          <span>FinMate</span>
          <span className="w-2 h-2 rounded-full bg-[var(--color-teal)] mt-1.5" />
        </div>
        
        <button 
          onClick={() => setIsManualEntryOpen(true)}
          className="group flex relative items-center justify-center gap-2 w-full bg-gray-900 text-white py-3.5 px-4 rounded-2xl font-medium shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/20 transition-all active:scale-[0.98] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]" />
          <Plus className="w-5 h-5 relative z-10" />
          <span className="relative z-10">Ghi chép nhanh</span>
        </button>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "relative flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 font-semibold text-[15px] group",
                  isActive
                    ? "text-[var(--color-teal)]"
                    : "text-gray-500 hover:bg-black/5 hover:text-gray-900"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-white shadow-sm border border-black/5 rounded-2xl -z-10"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <item.icon className={cn("w-5 h-5 transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User profile snippet */}
        <div className="flex items-center gap-3 px-2 py-4 border-t border-black/5 mt-auto">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-teal)] to-blue-600 p-[2px]">
            <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Hà" className="w-full h-full rounded-full border-2 border-white object-cover" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">Hà Nguyễn</p>
            <p className="text-xs font-medium text-gray-500">Gói Cơ bản</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden pb-[88px] md:pb-0 relative z-10">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
          <div className="max-w-5xl mx-auto w-full h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        {/* Floating Action Button (Mobile Only) */}
        <button 
          onClick={() => setIsManualEntryOpen(true)}
          className="md:hidden fixed bottom-[90px] right-6 w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-2xl shadow-black/30 z-40 active:scale-95 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>
      </main>

      {/* Bottom Nav for Mobile */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 bg-white/80 backdrop-blur-3xl border border-white rounded-[2rem] shadow-2xl z-50 flex justify-around p-2 items-center">
        {navItems.slice(0, 5).map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "relative flex flex-col items-center justify-center p-2 min-w-[60px] h-14 rounded-2xl transition-all",
                isActive ? "text-[var(--color-teal)]" : "text-gray-400 hover:text-gray-900"
              )}
            >
              <item.icon className={cn("w-6 h-6 mb-1 transition-transform", isActive && "scale-110 drop-shadow-sm")} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && (
                <motion.div 
                  layoutId="activeBottomNav"
                  className="absolute bottom-1 w-1 h-1 bg-[var(--color-teal)] rounded-full"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* App Level Modals */}
      <ManualEntryModal 
        isOpen={isManualEntryOpen} 
        onClose={() => setIsManualEntryOpen(false)} 
      />
    </div>
  );
}
