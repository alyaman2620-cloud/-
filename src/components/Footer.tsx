import React, { useState } from "react";
import { Heart, Mail, Phone, MapPin, Send, Check, ShieldCheck, FileText, ChevronLeft } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-24 md:pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                  <Heart className="w-7 h-7 text-blue-400 fill-blue-400/20" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white font-serif">
                  مبادرة <span className="text-blue-400">سَنَد</span>
                </h3>
                <p className="text-xs font-semibold text-emerald-400">سَنَدٌ لِكُلِّ يَتِيمٍ</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              المنصة الرقمية الوطنية المعرفية والتنموية الشاملة لرعاية وتمكين الأيتام. تسعى المبادرة إلى ترسيخ حوكمة البيانات، وتحويل الأيتام من الرعاية إلى الاستقلالية الكاملة.
            </p>

            {/* Helpline Badge */}
            <div className="inline-flex items-center gap-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-xs font-bold text-white">
              <Phone className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-slate-400 font-normal">خط المساندة والاستشارات المجاني:</div>
                <div className="text-base text-emerald-400 font-mono">800-124-7777</div>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-r-2 border-blue-500 pr-2">
              روابط رئيسية
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              {[
                { id: "home", label: "الرئيسية" },
                { id: "about", label: "عن المبادرة والروية" },
                { id: "tracks", label: "المسارات الاستراتيجية" },
                { id: "projects", label: "المشاريع التنموية" },
                { id: "library", label: "المكتبة الرقمية والأدلة" },
                { id: "news", label: "الأخبار والفعاليات" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActiveTab(link.id)}
                    className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-blue-500" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategic Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-r-2 border-emerald-500 pr-2">
              البرامج والدعم
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              {[
                { id: "volunteer", label: "برنامج التطوع التخصصي" },
                { id: "partners", label: "شراكات القطاع الخاص والأهلي" },
                { id: "team", label: "فريق العمل والاستشاريين" },
                { id: "faq", label: "الأسئلة الشائعة" },
                { id: "contact", label: "تواصل معنا واطلب مساندة" },
                { id: "policies", label: "السياسات وشروط الاستخدام" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActiveTab(link.id)}
                    className="hover:text-emerald-400 flex items-center gap-1 transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-r-2 border-indigo-500 pr-2">
              النشرة البريدية
            </h4>
            <p className="text-xs text-slate-400">
              اشترك للحصول على أحدث التقارير الإحصائية والأدلة الرقمية والمشاريع التنموية.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="البريد الإلكتروني..."
                  required
                  className="w-full bg-slate-800 border border-slate-700 text-white px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="absolute left-1 top-1 bottom-1 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                >
                  <Send className="w-3.5 h-3.5 rotate-180" />
                </button>
              </div>
              {subscribed && (
                <div className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-700 text-emerald-300 text-[11px] font-bold flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>تم الاشتراك بنجاح في نشرة مبادرة سند!</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>جميع الحقوق محفوظة لمبادرة سند © 2026 - سند لكل يتيم</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveTab("policies")} className="hover:text-slate-300">
              سياسة الخصوصية
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab("policies")} className="hover:text-slate-300">
              شروط الاستخدام
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab("admin")} className="hover:text-slate-300">
              بوابة الإدارة
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
