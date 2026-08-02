import React, { useState } from "react";
import { Heart, Layers, BookOpen, Users, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  setActiveTab,
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: "أهلاً بك في مبادرة سَنَد",
      subtitle: "سَنَدٌ لِكُلِّ يَتِيمٍ",
      description: "المنصة الرقمية الوطنية الشاملة والمعرفية والإدارية المخصصة لرعاية وتنمية وتمكين الأيتام وأسرهم بالوطن العربي.",
      icon: Heart,
      color: "from-blue-600 to-indigo-700",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "7 مسارات استراتيجية تنموية",
      subtitle: "رؤية شاملة ونقلة نوعية من الرعاية إلى التمكين",
      description: "نعمل عبر 7 مسارات متكاملة تضمن حصر البيانات، الحماية، التعليم، التمكين الاقتصادي، الدعم النفسي، التطوع والتحول الرقمي.",
      icon: Layers,
      color: "from-emerald-600 to-teal-700",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "المكتبة الرقمية والأدلة الوطنية",
      subtitle: "معرفة مفتوحة وصناع قرار موحدين",
      description: "أول مكتبة رقمية تضم أكثر من 180 دليلاً وسياسة وإجراءات عمل وحقائب تدريبية لجميع المؤسسات والباحثين برعاية الأيتام.",
      icon: BookOpen,
      color: "from-purple-600 to-indigo-700",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "انضم كشركاء ومتطوعين",
      subtitle: "عطاء مستدام يبني المستقبل",
      description: "شارِك بمهاراتك وتخصصك أو عقد شراكة استراتيجية لتوفير حياة كريمة وفرص عمل حقيقية لشباب الأيتام والأسر المنتجة.",
      icon: Users,
      color: "from-amber-600 to-orange-700",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const slide = slides[currentStep];
  const Icon = slide.icon;

  const handleNext = () => {
    if (currentStep < slides.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
      setActiveTab("home");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
        {/* Header Image Banner */}
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover transition-transform duration-700 transform scale-105"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${slide.color} opacity-80 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/30">
                الخطوة {currentStep + 1} من {slides.length}
              </span>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white text-xs font-bold bg-black/30 hover:bg-black/50 px-3 py-1 rounded-full transition-colors"
              >
                تخطي التعريف
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white text-slate-900 flex items-center justify-center shadow-lg">
                <Icon className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white font-serif">{slide.title}</h3>
                <p className="text-xs text-blue-200 font-bold">{slide.subtitle}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            {slide.description}
          </p>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStep(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentStep === idx ? "w-8 bg-blue-600" : "w-2.5 bg-slate-200 dark:bg-slate-700"
                }`}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            {currentStep > 0 ? (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
                <span>السابق</span>
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 transition-all transform active:scale-95"
            >
              <span>{currentStep === slides.length - 1 ? "البدء واستكشاف المنصة" : "التالي"}</span>
              {currentStep === slides.length - 1 ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <ArrowLeft className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
