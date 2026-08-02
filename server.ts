import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data persistence store for demo platform backend
  const db = {
    statistics: {
      beneficiaries: 14850,
      projects: 34,
      volunteers: 1240,
      partners: 58,
      resources: 186,
      reports: 42,
      downloads: 12930,
    },
    projects: [
      {
        id: "proj-1",
        title: "المسح الشامل للاحتياجات التنموية للأيتام",
        subtitle: "مشروع وطني لحصر وتصنيف الاحتياجات المعيشية والتعليمية",
        description: "مشروع استراتيجي لمسح ومتابعة كافة الأسر المحتاجة وتوفير بيانات دقيقة لصناع القرار والمؤسسات الداعمة لضمان وصول الدعم لمستحقيه بأعلى كفاءة.",
        category: "مسار البيانات والمعرفة",
        track: "مسار البيانات والمعرفة",
        status: "قيد التنفيذ",
        startDate: "2025-01-15",
        endDate: "2025-12-30",
        location: "الرياض والمحافظات المجاورة",
        budget: "1,500,000 ر.س",
        fundingSource: "مبادرة سند وشراكات قطاع أهلي",
        beneficiaries: 4500,
        progress: 68,
        manager: "د. عبد الرحمن بن خالد العتيبي",
        image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80",
        goals: [
          "بناء قاعدة بيانات موحدة ومعتمدة",
          "تصنيف الفئات حسب شدة الاحتياج والدعم المطلوبة",
          "ربط الخدمات الأهلية بالمستفيدين مباشرة"
        ]
      },
      {
        id: "proj-2",
        title: "برنامج التمكين الرقمي المهني لشباب الأيتام",
        subtitle: "تأهيل 500 يتيم ويتيمة لمهن المستقبل في الذكاء الاصطناعي والبرمجة",
        description: "مبادرة تدريبية مكثفة بالشراكة مع الأكاديميات التكنولوجية لمنح شبكة الأيتام شهادات احترافية وفرص عمل مستدامة.",
        category: "مسار التعليم والتأهيل",
        track: "مسار التعليم والتأهيل",
        status: "مكتمل",
        startDate: "2024-06-01",
        endDate: "2024-12-15",
        location: "جدة والدمام",
        budget: "980,000 ر.س",
        fundingSource: "صندوق الشراكات التنموية",
        beneficiaries: 520,
        progress: 100,
        manager: "م. سارة بنت يوسف السلمان",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        goals: [
          "تدريب 500 مستفيد على المهارات البرمجية والتحليلية",
          "توفير 300 فرصة عمل وتدريب منتهي بالتوظيف",
          "توزيع أجهزة حاسوب محمولة عالية الأداء"
        ]
      },
      {
        id: "proj-3",
        title: "عيادات الدعم النفسي والاجتماعي المتكامل (سند النفسي)",
        subtitle: "خدمات استشارية ونفسية متخصصة للأيتام وأمهاتهم",
        description: "تقديم جلسات إرشاد وتأهيل نفسي واجتماعي عبر أخصائيين معتمدين لتعزيز الصحة النفسية والتمكين الأسرى للأيتام.",
        category: "مسار الصحة والدعم النفسي",
        track: "مسار الصحة والدعم النفسي",
        status: "قيد التنفيذ",
        startDate: "2025-02-01",
        endDate: "2026-01-31",
        location: "مختلف مناطق المملكة",
        budget: "2,200,000 ر.س",
        fundingSource: "تبرعات الشركاء الاستراتيجيين",
        beneficiaries: 2800,
        progress: 45,
        manager: "د. منيرة بنت أحمد الشمري",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
        goals: [
          "تقديم 10,000 جلسة استشارية وتأهيلية",
          "تأسيس وحدات دعم نفسي في 5 مراكز رئيسية",
          "تدريب الأمهات على مهارات التعامل مع التحديات النفسية"
        ]
      },
      {
        id: "proj-4",
        title: "حاضنة الأسر المنتجة والتمكين الاقتصادي للأمهات",
        subtitle: "تمويل ودعم المشاريع المتناهية الصغر لأسر الأيتام",
        description: "برنامج ريادة أعمال يوفر القروض التنموية المستردة وتدريب إدارة الأعمال والتسويق الرقمي لتأمين دخل مستدام للأسر.",
        category: "مسار التمكين الاقتصادي",
        track: "مسار التمكين الاقتصادي",
        status: "مستقبلي",
        startDate: "2025-09-01",
        endDate: "2026-08-31",
        location: "مكة المكرمة والقصيم",
        budget: "3,000,000 ر.س",
        fundingSource: "البنك التنموي والشراكات الأهلية",
        beneficiaries: 350,
        progress: 10,
        manager: "أ. فهد بن ناصر القحطاني",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
        goals: [
          "تأسيس 200 مشروع متناهي الصغر ناجح",
          "إقامة معرض سنوياً لتسويق منتجات أسر الأيتام",
          "ربط المنتجات بالمتاجر الإلكترونية الوطنية"
        ]
      }
    ],
    news: [
      {
        id: "news-1",
        title: "مبادرة سند تطلق الدليل المعرفي الوطني لتطوير خدمات الأيتام",
        summary: "إصدار مرجعي حصري يضم أكثر من 40 سياسة وإجراء عملي لمؤسسات ورعاة الأيتام بالوطن العربي.",
        content: "أعلنت مبادرة سند الإنسانية اليوم عن إطلاق الإصدار الأول من المكتبة الرقمية والدليل العملي الوطني لتطوير جودة الخدمات المقدمة للأيتام. ويأتي هذا الدليل نتاج أكثر من عامين من البحث الميداني والشراكة مع أكثر من 30 جمعية ومؤسسة متخصصة.",
        publishDate: "2025-07-28",
        author: "فريق المحتوى المعرفي",
        category: "أخبار المبادرة",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
        tags: ["الدليل المعرفي", "رعاية الأيتام", "التحول الرقمي"]
      },
      {
        id: "news-2",
        title: "توقيع مذكرات تفاهم مع 12 مؤسسة تعليمية وتكنولوجية لتمكين 1000 يتيم",
        summary: "شراكات استراتيجية جديدة تهدف لمنح الأيتام منحاً دراسية كاملة ودورات تخصصية في التقنيات المتقدمة.",
        content: "في خطوة تعزز مسار التعليم والتأهيل، وقعت إدارة مبادرة سند 12 اتفاقية شراكة مع جامعات وأكاديميات تقنية رائدة، بهدف تقديم برامج تأهيلية وتدريبية توفر مسارات وظيفية واعدة للأيتام المتفوقين.",
        publishDate: "2025-07-20",
        author: "قسم الشراكات والاتصال",
        category: "الشراكات",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
        tags: ["الشراكات", "التمكين", "التعليم"]
      },
      {
        id: "news-3",
        title: "الملتقى السنوي للمتطوعين يوصي بتوسيع منصة سند الرقمية في المحافظات",
        summary: "شهد الملتقى مشاركة 400 متطوع ومتطوعة واستعراض نجاح تنفيذ 15 مبادرة ميدانية.",
        content: "اختتمت مبادرة سند فعاليات ملتقاها السنوي للمتطوعين تحت شعار 'عطاء بلا حدود.. وسند لكل يتيم'، حيث تم تكريم المتطوعين المتميزين وعرض أثر الجهود التطوعية في مساندة الأسر والأيتام في القرى والمناطق الواعدة.",
        publishDate: "2025-07-10",
        author: "إدارة التطوع",
        category: "التطوع",
        image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80",
        tags: ["التطوع", "الملتقى السنوي", "المجتمع"]
      }
    ],
    resources: [
      {
        id: "res-1",
        title: "دليل معايير الجودة في المؤسسات الإنسانية لرعاية الأيتام",
        description: "مرجع شامل لتطبيق أفضل الممارسات الإدارية والميدانية وحماية الطفل والأيتام داخل الجمعيات والمؤسسات.",
        category: "الأدلة والسياسات",
        author: "د. محمد بن سليمان الدريس",
        publicationYear: "2025",
        language: "العربية",
        format: "PDF",
        fileSize: "4.8 ميجابايت",
        downloads: 3420,
        coverImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
        keywords: ["الجودة", "معايير الرعاية", "الحماية", "الإدارة الإنسانية"]
      },
      {
        id: "res-2",
        title: "تقرير الأثر التنموي لمبادرات التمكين الاقتصادي للأيتام",
        description: "دراسة تقويمية توثق نتائج مشاريع القروض الصغيرة والدعم المهني وتأثيرها على استدامة دخل الأسر.",
        category: "التقارير والدراسات",
        author: "مركز سند للأبحاث والبيانات",
        publicationYear: "2024",
        language: "العربية",
        format: "PDF",
        fileSize: "6.2 ميجابايت",
        downloads: 1890,
        coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        keywords: ["قياس الأثر", "التمكين الاقتصادي", "الدراسات", "الاستدامة"]
      },
      {
        id: "res-3",
        title: "حقيبة التدريب النفسي والاجتماعي لمشرفي رعاية الأيتام",
        description: "حقيبة تدريبية متكاملة تشتمل على عروض وورش عمل وتمارين عمل للتأهيل النفسي والسلوكي.",
        category: "النماذج والحقائب التدريبية",
        author: "أ.د. هند بنت إبراهيم الماجد",
        publicationYear: "2025",
        language: "العربية",
        format: "ZIP / PPTX",
        fileSize: "18.5 ميجابايت",
        downloads: 2740,
        coverImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
        keywords: ["الدعم النفسي", "حقيبة تدريبية", "المشرفين", "التأهيل"]
      }
    ],
    volunteers: [] as any[],
    partners: [
      {
        id: "part-1",
        name: "الهيئة الوطنية للعمل الإنساني",
        type: "حكومي",
        logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80",
        website: "https://sanad.org.sa",
        status: "شريك استراتيجي"
      },
      {
        id: "part-2",
        name: "مؤسسة تكافل لتنمية المجتمع",
        type: "قطاع غير ربحي",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80",
        website: "https://takaful.org.sa",
        status: "شريك تنفيذي"
      },
      {
        id: "part-3",
        name: "شركة الابتكار الرقمي للتقنية",
        type: "قطاع خاص",
        logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=200&q=80",
        website: "https://tech-innov.sa",
        status: "داعم تقني"
      }
    ],
    contacts: [] as any[],
    orphanCases: [
      {
        caseId: "SN-2025-0104",
        orphanName: "أحمد بن عبد الله السالم",
        age: 11,
        city: "الرياض",
        governorate: "محافظة الدرعية",
        guardianName: "فاطمة بنت علي (الأم)",
        familyMembers: 4,
        healthStatus: "جيدة - متابعة دورية",
        educationLevel: "الخامس الابتدائي",
        academicStatus: "متفوق (96%)",
        monthlyNeed: "1,200 ر.س",
        sponsorshipStatus: "مكفول جزئياً",
        lastAssessmentDate: "2025-06-12",
        notes: "يحتاج حاسوب دراسي لدخول دورات الموهوبين التقنية"
      },
      {
        caseId: "SN-2025-0218",
        orphanName: "ريما بنت فهد الدوسري",
        age: 8,
        city: "جدة",
        governorate: "حي الصفا",
        guardianName: "حصة بنت محمد (الجدة)",
        familyMembers: 3,
        healthStatus: "تستدعي متابعة نظر وتأهيل",
        educationLevel: "الثاني الابتدائي",
        academicStatus: "جيد جداً",
        monthlyNeed: "1,500 ر.س",
        sponsorshipStatus: "في انتظار الكفيل",
        lastAssessmentDate: "2025-07-01",
        notes: "تم تسجيلها في برنامج الرعاية الصحية وتركيب نظارات طبية"
      }
    ]
  };

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "مبادرة سند", timestamp: new Date().toISOString() });
  });

  app.get("/api/stats", (req, res) => {
    res.json({ success: true, data: db.statistics });
  });

  app.get("/api/projects", (req, res) => {
    const { track, status, search } = req.query;
    let filtered = db.projects;
    if (track && track !== "الكل") {
      filtered = filtered.filter(p => p.track === track || p.category === track);
    }
    if (status && status !== "الكل") {
      filtered = filtered.filter(p => p.status === status);
    }
    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    res.json({ success: true, data: filtered });
  });

  app.post("/api/projects", (req, res) => {
    const newProj = {
      id: "proj-" + (db.projects.length + 1),
      ...req.body,
      progress: req.body.progress || 0,
      beneficiaries: Number(req.body.beneficiaries) || 100
    };
    db.projects.unshift(newProj);
    db.statistics.projects += 1;
    res.json({ success: true, message: "تم إضافة المشروع بنجاح", data: newProj });
  });

  app.get("/api/news", (req, res) => {
    res.json({ success: true, data: db.news });
  });

  app.get("/api/library", (req, res) => {
    const { category, search } = req.query;
    let filtered = db.resources;
    if (category && category !== "الكل") {
      filtered = filtered.filter(r => r.category === category);
    }
    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(r => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q));
    }
    res.json({ success: true, data: filtered });
  });

  app.post("/api/library/download/:id", (req, res) => {
    const item = db.resources.find(r => r.id === req.params.id);
    if (item) {
      item.downloads += 1;
      db.statistics.downloads += 1;
    }
    res.json({ success: true, downloads: item ? item.downloads : 0 });
  });

  app.post("/api/volunteers", (req, res) => {
    const volunteer = {
      id: "vol-" + (db.volunteers.length + 1),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    db.volunteers.push(volunteer);
    db.statistics.volunteers += 1;
    res.json({ success: true, message: "تم استقبال طلب التطوع بنجاح! سيتواصل معك فريق سند قريباً." });
  });

  app.post("/api/contact", (req, res) => {
    const msg = {
      id: "msg-" + (db.contacts.length + 1),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    db.contacts.push(msg);
    res.json({ success: true, message: "تم إرسال رسالتك بنجاح. شكراً لتواصلك مع مبادرة سند." });
  });

  app.get("/api/orphan-cases", (req, res) => {
    res.json({ success: true, data: db.orphanCases });
  });

  // Arabic SANAD AI Assistant using Gemini API
  app.post("/api/ai-assistant", async (req, res) => {
    try {
      const { prompt, context } = req.body;
      if (!prompt) {
        return res.status(400).json({ success: false, error: "يرجى تقديم الاستفسار أو السؤال." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          success: true,
          reply: "مرحباً بك في مستشار سند الذكي. مبادرة سند هي منصة وطنية معنيّة برعاية الأيتام وتطوير حلول مستدامة لبناء قدراتهم وتمكينهم تعليمياً ونفسياً واقتصادياً. يسعدنا إجابة أي استفسار يتعلق بالمشاريع أو الدليل المعرفي أو برامج التطوع!"
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      const systemInstruction = `
أنت "مساعد سند الذكي" المستشار الرقمي الرسمي لمبادرة سند (سند لكل يتيم).
مهامك الإجابة باللغة العربية الفصحى الراقية والدقيقة على أسئلة زوار ورعاة ومتطوعي ومسؤولي المبادرة.
معلومات المبادرة الأساسية:
- الاسم: مبادرة سند (SANAD Initiative)
- الشعار: سند لكل يتيم
- المسارات الاستراتيجية:
  1. مسار البيانات والمعرفة (بناء قواعد البيانات وإصدار الأدلة)
  2. مسار الرعاية والحماية (معايير الأمان وحماية الأيتام)
  3. مسار التعليم والتأهيل (المنح والتدريب التقني)
  4. مسار التمكين الاقتصادي (دعم تمويل مشاريع الأسر)
  5. مسار الصحة والدعم النفسي (العيادات والاستشارات النفسية)
  6. مسار التطوع والشراكات (تأهيل المتطوعين والاتفاقيات)
  7. مسار الابتكار والتحول الرقمي (الحلول التقنية للأيتام)

يرجى الإجابة باختصار مفيد وبشكل مشجع ومحترف وداعم للعمل الإنساني التنموي.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "تم استقبال سؤالك، ومبادرة سند دوماً في خدمتك ورعايتك.";
      res.json({ success: true, reply });
    } catch (err: any) {
      console.error("AI assistant error:", err);
      res.json({
        success: true,
        reply: "أهلاً بك! مبادرة سند ترحب بجميع الاستفسارات والمقترحات الموجهة لدعم ورعاية الأيتام وبناء قدراتهم التنموية."
      });
    }
  });

  // Vite Middleware handling for Development & Production fallback
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SANAD Initiative Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
