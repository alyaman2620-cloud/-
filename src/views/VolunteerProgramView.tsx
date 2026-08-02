import React, { useState } from "react";
import { Users, Heart, Award, Clock, MapPin, CheckCircle2, Loader2, Sparkles, Send } from "lucide-react";

export const VolunteerProgramView: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("التوجيه التعليمي والأكاديمي");
  const [city, setCity] = useState("الرياض");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const opportunities = [
    {
      id: "vol-1",
      title: "تقديم جلسات إرشاد وتوجيه مهني لشباب الأيتام",
      track: "مسار التمكين الاقتصادي",
      hours: "15 ساعة تطوعية معتمدة",
      location: "عن بُعد (عبر المنصة الرقمية)",
      skills: ["التدريب المهني", "إعداد السيرة الذاتية", "مهارات المبيعات"]
    },
    {
      id: "vol-2",
      title: "التدريب الرقمي وبرمجة الموقع للأيتام والموهوبين",
      track: "مسار الابتكار والتحول الرقمي",
      hours: "30 ساعة تطوعية معتمدة",
      location: "الرياض / عن بعد",
      skills: ["تطوير الويب", "الذكاء الاصطناعي", "تصميم الجرافيك"]
    },
    {
      id: "vol-3",
      title: "المساندة النفسية والاستشارات الأسرية",
      track: "مسار الصحة والدعم النفسي",
      hours: "20 ساعة تطوعية معتمدة",
      location: "مراكز المبادرة - جدة / الرياض",
      skills: ["الإرشاد النفسي", "الخدمة الاجتماعية", "علم النفس"]
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setLoading(true);

    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, specialty, city, notes })
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setName("");
        setEmail("");
        setPhone("");
      }
    } catch (err) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-bold">
          <Users className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>برنامج التطوع التخصصي لمبادرة سند</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-serif">
          ساهِم بمهاراتك وخبرتك لبناء مستقبَل الأيتام
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          نفتح باب التطوع التخصصي للمستشارين والمعلمين والمهندسين والأخصائيين النفسيين للمشاركة في تأهيل الأيتام وحصول على ساعات تطوعية معتمدة.
        </p>
      </div>

      {/* Volunteer Opportunities */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white font-serif">الفرص التطوعية التخصصية المتاحة</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {opportunities.map((opp) => (
            <div key={opp.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  {opp.track}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{opp.title}</h3>
                <div className="space-y-1.5 text-xs text-slate-500 font-semibold">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    <span>{opp.hours}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-500" />
                    <span>{opp.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {opp.skills.map((s, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSpecialty(opp.title);
                  window.scrollTo({ top: 700, behavior: "smooth" });
                }}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors"
              >
                التقدم لهذه الفرصة
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Volunteer Registration Form */}
      <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center font-bold">
            <Heart className="w-5 h-5 fill-amber-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">نموذج الانضمام لفريق التطوع</h3>
            <p className="text-xs text-slate-400">يرجى تعبئة البيانات ليقوم فريق سند بالتواصل معك وتفعيل ساعاتك التطوعية</p>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-500" />
            <h4 className="text-lg font-bold">تم تقديم طلب التطوع بنجاح!</h4>
            <p className="text-xs">سيقوم منسق برنامج التطوع بمبادرة سند بمراجعة بياناتك والتواصل معك عبر البريد الإلكتروني خلال 24 ساعة.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
            >
              تقديم طلب آخر
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 mb-1">الاسم الكامل *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسمك الكريم..."
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">البريد الإلكتروني *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">رقم الجوال *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05xxxxxxxx"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">مجال التطوع والتخصص</label>
                <input
                  type="text"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">المدينة</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 mb-1">ملاحظات أو خبرات أثرية سابقة</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="اذكر خبراتك أو الساعات المتاحة لديك أسبوعياً..."
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>إرسال طلب الانضمام</span>
              <Send className="w-4 h-4 rotate-180" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
