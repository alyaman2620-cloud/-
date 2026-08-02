import React from "react";
import { ShieldCheck, Lock, FileText, CheckCircle2 } from "lucide-react";

export const PoliciesView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>السياسات والأطر التنظيمية</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-serif">
          سياسة الخصوصية وشروط الاستخدام
        </h1>
        <p className="text-xs text-slate-500 font-medium">تاريخ التحديث الأخير: أغسطس 2026</p>
      </div>

      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-8 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
        {/* Section 1 */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2">
            <Lock className="w-5 h-5 text-blue-600" />
            <span>1. حماية بيانات الأيتام وسرية المعلومات</span>
          </h2>
          <p>
            تلتزم مبادرة سند بأعلى المعايير الوطنية لحماية الخصوصية وسرية البيانات الخاصة بالأيتام وأسرهم. يتم تشفير جميع سجلات البيانات والبطاقات الصحية والتعليمية وفق بروتوكولات التشفير المتقدمة (AES-256).
          </p>
          <ul className="space-y-2 pr-4 list-disc text-slate-600 dark:text-slate-400">
            <li>لا يتم مشاركة بيانات مستفيدي المبادرة مع أي جهات تجارية أو غير مصرح لها.</li>
            <li>يتم الوصول إلى بيانات الأيتام فقط من قبل المشرفين الاجتماعيين المعتمدين وبصلاحيات موثقة.</li>
          </ul>
        </div>

        {/* Section 2 */}
        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            <span>2. حقوق استخدام المكتبة الرقمية والأدلة الوطنية</span>
          </h2>
          <p>
            تتاح جميع الأدلة والسياسات والأبحاث المنشورة في المكتبة الرقمية لمبادرة سند للاستخدام غير التجاري للباحثين والمؤسسات الأهلية، مع ضرورة الإشارة إلى المصدر (مبادرة سند - سند لكل يتيم).
          </p>
        </div>

        {/* Section 3 */}
        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-purple-600" />
            <span>3. ميثاق السلوك الأخلاقي والتطوع الإنساني</span>
          </h2>
          <p>
            يلتزم جميع المتطوعين والخبراء المنضمين لمبادرة سند بميثاق حماية الطفل، والامتناع التام عن التصوير أو النشر المباشر لصور الأيتام بأسلوب يمس الكرامة، والتركيز الحصري على التمكين والتأهيل الكفء.
          </p>
        </div>
      </div>
    </div>
  );
};
