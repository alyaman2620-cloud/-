import React, { useState } from "react";
import { Sparkles, X, Send, Bot, User, Loader2, BookOpen, Layers } from "lucide-react";

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
}

interface Message {
  sender: "user" | "ai";
  text: string;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  setActiveTab,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "أهلاً بك في **مساعد سند الذكي**! أنا مستشارك الرقمي للإجابة على جميع الاستفسارات الخاصة برعاية الأيتام، المسارات الاستراتيجية لمبادرة سند، الأدلة الرقمية، وتأهيل الأسر. كيف يمكنني مساعدتك اليوم؟"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    "ما هي المسارات الاستراتيجية السبعة لمبادرة سند؟",
    "كيف يمكنني الاستفادة من المكتبة الرقمية لمبادرة سند؟",
    "ما هي آلية التمكين الرقمي والمهني للأيتام؟",
    "كيف تصبح شركاً أو متطوعاً في المبادرة؟"
  ];

  const handleSend = async (textToSend?: string) => {
    const prompt = textToSend || input;
    if (!prompt.trim() || loading) return;

    const newMessages: Message[] = [...messages, { sender: "user", text: prompt }];
    setMessages(newMessages);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.success && data.reply) {
        setMessages([...newMessages, { sender: "ai", text: data.reply }]);
      } else {
        setMessages([
          ...newMessages,
          {
            sender: "ai",
            text: "مرحباً بك! مبادرة سند ترحب بجميع الاستفسارات المتعلقة بدعم الأيتام، ونحن يسعدنا التجاوب معك وتوجيهك لأفضل المبادرات والحلول."
          }
        ]);
      }
    } catch (err) {
      setMessages([
        ...newMessages,
        {
          sender: "ai",
          text: "أهلاً بك! يمكنك تصفح كافة مشاريع وأدلة مبادرة سند عبر المنصة مباشرة أو التواصل معنا عبر خط الدعم المباشر."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 flex flex-col h-[80vh]">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold font-serif flex items-center gap-2">
                مساعد سند الذكي
                <span className="px-2 py-0.5 text-[10px] bg-emerald-500 text-white font-sans rounded-full font-bold">
                  Gemini AI
                </span>
              </h3>
              <p className="text-xs text-blue-200">المستشار الرقمي لأبحاث ومشاريع رعاية الأيتام</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-4 py-2.5 bg-blue-50/60 dark:bg-blue-950/30 border-b border-blue-100 dark:border-blue-900/50 flex gap-2 overflow-x-auto text-xs">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="shrink-0 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-bold hover:bg-blue-100 transition-colors"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                m.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                  m.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                }`}
              >
                {m.sender === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div
                className={`max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed ${
                  m.sender === "user"
                    ? "bg-blue-600 text-white rounded-tl-none font-medium"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tr-none border border-slate-200/80 dark:border-slate-700"
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-slate-400 text-xs font-bold">
              <div className="w-9 h-9 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2 p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span>جارٍ صياغة الإجابة المعرفية...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="اكتب استفسارك لمستشار سند الذكي..."
            className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 rounded-2xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="p-3 rounded-2xl bg-blue-600 text-white disabled:opacity-40 hover:bg-blue-700 transition-colors"
          >
            <Send className="w-5 h-5 rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};
