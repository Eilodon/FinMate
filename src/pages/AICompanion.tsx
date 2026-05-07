import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Send, ShieldAlert, Sparkles, BrainCircuit, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  isAdvice?: boolean;
}

export default function AICompanion() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: "Chào Hà, mình thấy dạo này bạn hơi căng thẳng vì chi tiêu cuối tháng. Có khoản tiền nào làm bạn phải nghĩ ngợi không?",
    }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: Message = { id: Date.now().toString(), sender: "user", text: input };
    setMessages(prev => [...prev, newMsg]);
    setInput("");

    // Mock AI Response
    setTimeout(() => {
      let aiText = "Mình hiểu cảm giác đó. Đôi khi chi tiêu cho công việc khiến mình bị lệch ngân sách.";
      let isAdvice = false;

      if (newMsg.text.toLowerCase().includes("tiết kiệm")) {
        aiText = "Với mức thu nhập hiện tại, nếu bạn thử dành riêng 10% ngay từ đầu tháng vào 'Quỹ an tâm' thì sao? Khoảng 1.3 triệu. Bạn không cần phải ép mình quá mức đâu.";
        isAdvice = true;
      }

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: "ai",
        text: aiText,
        isAdvice
      }]);
    }, 1000);
  };

  const triggerShadowMirror = () => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender: "ai",
      text: "GƯƠNG PHẢN CHIẾU (ADR-C2): Tuần này có khoản chi nào khiến bạn cảm thấy... khó chịu không? (Không cần phải là khoản mua 'xấu', chỉ cần bạn thấy lấn cấn khi vừa thanh toán xong). Đọc lại cảm xúc của mình có thể giúp bạn hiểu rõ nguyên nhân gốc rễ đó.",
      isAdvice: false
    }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] md:h-[calc(100vh-64px)]">
      <header className="mb-4 flex-shrink-0 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Hội thoại cùng AI
            <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ml-2">Bạn Tâm Lý</span>
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)] mt-1 flex items-center gap-1">
            <BrainCircuit className="w-3 h-3" />
            On-device ML (Gemma 3) - Privacy First
          </p>
        </div>
        <button 
          onClick={triggerShadowMirror}
          className="bg-black/5 hover:bg-black/10 text-[var(--color-ink)] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors"
        >
          <Moon className="w-3 h-3" />
          Bài tập Phản chiếu
        </button>
      </header>

      <div className="flex-1 glass-panel rounded-3xl overflow-hidden flex flex-col relative">
        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6"
        >
          {messages.map(msg => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex max-w-[85%] md:max-w-[70%]",
                msg.sender === 'user' ? "ml-auto" : "mr-auto"
              )}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
              )}
              <div className={cn(
                "p-4 rounded-2xl",
                msg.sender === "user" 
                  ? "bg-[var(--color-ink)] text-white rounded-tr-sm" 
                  : "bg-white border border-black/5 shadow-sm rounded-tl-sm"
              )}>
                <p className="text-[14px] leading-relaxed">{msg.text}</p>
                
                {/* ADR-B1 AI Influence Guard */}
                {msg.isAdvice && (
                  <div className="mt-3 pt-3 border-t border-black/5">
                    <div className="flex items-start gap-2 bg-yellow-50/50 p-2 rounded-lg border border-yellow-100/50">
                      <ShieldAlert className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] font-medium text-yellow-800">Gợi ý từ dữ liệu</p>
                        <p className="text-[10px] text-yellow-600/80 leading-snug">Vui lòng cân nhắc kỹ trước khi thực hiện giao dịch lớn. Mình là trợ lý AI, không phải cố vấn tài chính chuyên nghiệp.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white/80 backdrop-blur-md border-t border-black/5">
          <div className="relative">
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Nhắn gì đó..."
              className="w-full bg-black/5 border-none rounded-xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-[var(--color-teal)]/30 outline-none"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-[var(--color-teal)] text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4 ml-[-2px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
