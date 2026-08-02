export type UserRole =
  | "guest"
  | "volunteer"
  | "editor"
  | "content_manager"
  | "project_manager"
  | "admin"
  | "super_admin"
  | "case_manager";

export interface StrategicTrack {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  objectives: string[];
  expectedOutcomes: string[];
  iconName: string;
  color: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  track: string;
  status: "قيد التنفيذ" | "مكتمل" | "مستقبلي";
  startDate: string;
  endDate: string;
  location: string;
  budget: string;
  fundingSource: string;
  beneficiaries: number;
  progress: number;
  manager: string;
  image: string;
  goals: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishDate: string;
  author: string;
  category: string;
  image: string;
  tags: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  author: string;
  publicationYear: string;
  language: string;
  format: string;
  fileSize: string;
  downloads: number;
  coverImage: string;
  keywords: string[];
}

export interface Partner {
  id: string;
  name: string;
  type: "حكومي" | "قطاع غير ربحي" | "قطاع خاص" | "جامعي / بحثي";
  logo: string;
  website: string;
  status: string;
  description?: string;
  contribution?: string;
}

export type PartnerItem = Partner;

export interface TeamMember {
  id: string;
  name: string;
  photo?: string;
  avatar?: string;
  position?: string;
  role?: string;
  track?: string;
  bio: string;
  email: string;
  responsibilities?: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "عام" | "التطوع" | "المشاريع" | "المكتبة والمعرفة" | "الشراكات" | "الرعاية والكفالة";
  helpfulCount?: number;
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  city: string;
  status: "قيد المراجعة" | "مقبول" | "مستكفي";
  createdAt: string;
  notes?: string;
}

export interface OrphanCase {
  caseId: string;
  orphanName: string;
  age: number;
  city: string;
  governorate: string;
  guardianName: string;
  familyMembers: number;
  healthStatus: string;
  educationLevel: string;
  academicStatus: string;
  monthlyNeed: string;
  sponsorshipStatus: string;
  lastAssessmentDate: string;
  notes: string;
}

export interface SystemStats {
  beneficiaries: number;
  projects: number;
  volunteers: number;
  partners: number;
  resources: number;
  reports: number;
  downloads: number;
}
