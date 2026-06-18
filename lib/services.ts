import {
  Activity,
  AlertTriangle,
  Baby,
  Bone,
  Crown,
  Drill,
  HeartPulse,
  Layers,
  Microscope,
  Palette,
  Pill,
  Scan,
  Scissors,
  Shield,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  Syringe,
  Timer,
  type LucideIcon,
  Wrench,
  Zap,
} from "lucide-react";

export type ServiceCategory =
  | "General Dentistry"
  | "Cosmetic Dentistry"
  | "Restorative Dentistry"
  | "Root Canal Treatments"
  | "Implants"
  | "Orthodontics"
  | "Pediatric Dentistry"
  | "Oral Surgery"
  | "Preventive Care"
  | "Emergency Dentistry";

export interface Service {
  category: ServiceCategory;
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
}

export const serviceCategories: ServiceCategory[] = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Restorative Dentistry",
  "Root Canal Treatments",
  "Implants",
  "Orthodontics",
  "Pediatric Dentistry",
  "Oral Surgery",
  "Preventive Care",
  "Emergency Dentistry",
];

export const services: Service[] = [
  {
    category: "General Dentistry",
    name: "Dental Checkup",
    slug: "dental-checkup",
    description: "Comprehensive oral exam to keep your smile healthy.",
    icon: Stethoscope,
  },
  {
    category: "General Dentistry",
    name: "Teeth Cleaning",
    slug: "teeth-cleaning",
    description: "Professional cleaning to remove plaque and brighten teeth.",
    icon: Sparkles,
  },
  {
    category: "General Dentistry",
    name: "Fillings",
    slug: "fillings",
    description: "Restore damaged teeth with durable, natural-looking fillings.",
    icon: Wrench,
  },
  {
    category: "General Dentistry",
    name: "Extractions",
    slug: "extractions",
    description: "Gentle tooth removal with minimal discomfort and care.",
    icon: Scissors,
  },
  {
    category: "General Dentistry",
    name: "Wisdom Tooth Removal",
    slug: "wisdom-tooth-removal",
    description: "Safe extraction of impacted or problematic wisdom teeth.",
    icon: Bone,
  },
  {
    category: "General Dentistry",
    name: "Digital X-rays",
    slug: "digital-x-rays",
    description: "Low-radiation imaging for precise diagnosis and planning.",
    icon: Scan,
  },
  {
    category: "General Dentistry",
    name: "Gum Treatment",
    slug: "gum-treatment",
    description: "Treat gum disease and restore healthy tissue effectively.",
    icon: HeartPulse,
  },
  {
    category: "Cosmetic Dentistry",
    name: "Teeth Whitening",
    slug: "teeth-whitening",
    description: "Brighten your smile safely with professional whitening.",
    icon: Sun,
  },
  {
    category: "Cosmetic Dentistry",
    name: "Veneers",
    slug: "veneers",
    description: "Custom porcelain shells for a flawless, natural smile.",
    icon: Layers,
  },
  {
    category: "Cosmetic Dentistry",
    name: "Smile Makeovers",
    slug: "smile-makeovers",
    description: "Complete smile transformation tailored to your goals.",
    icon: Smile,
  },
  {
    category: "Cosmetic Dentistry",
    name: "Gap Closure",
    slug: "gap-closure",
    description: "Close gaps between teeth for a balanced, confident smile.",
    icon: Palette,
  },
  {
    category: "Restorative Dentistry",
    name: "Crowns",
    slug: "crowns",
    description: "Protect and restore weakened teeth with custom crowns.",
    icon: Crown,
  },
  {
    category: "Restorative Dentistry",
    name: "Bridges",
    slug: "bridges",
    description: "Replace missing teeth with stable, natural-looking bridges.",
    icon: Activity,
  },
  {
    category: "Restorative Dentistry",
    name: "Dentures",
    slug: "dentures",
    description: "Comfortable full or partial dentures for restored function.",
    icon: Smile,
  },
  {
    category: "Restorative Dentistry",
    name: "Tooth Restoration",
    slug: "tooth-restoration",
    description: "Rebuild damaged teeth to full strength and appearance.",
    icon: Wrench,
  },
  {
    category: "Root Canal Treatments",
    name: "Single Sitting RCT",
    slug: "single-sitting-rct",
    description: "Complete root canal treatment in a single comfortable visit.",
    icon: Timer,
  },
  {
    category: "Root Canal Treatments",
    name: "Multi Sitting RCT",
    slug: "multi-sitting-rct",
    description: "Thorough root canal therapy across multiple sessions.",
    icon: Drill,
  },
  {
    category: "Root Canal Treatments",
    name: "Re-RCT",
    slug: "re-rct",
    description: "Retreatment of previously treated root canals when needed.",
    icon: Syringe,
  },
  {
    category: "Implants",
    name: "Dental Implants",
    slug: "dental-implants",
    description: "Permanent tooth replacement with titanium implant roots.",
    icon: Bone,
  },
  {
    category: "Implants",
    name: "Full Mouth Implants",
    slug: "full-mouth-implants",
    description: "Complete arch restoration with implant-supported teeth.",
    icon: Layers,
  },
  {
    category: "Implants",
    name: "Implant Dentures",
    slug: "implant-dentures",
    description: "Secure dentures anchored by dental implants for stability.",
    icon: Crown,
  },
  {
    category: "Orthodontics",
    name: "Braces",
    slug: "braces",
    description: "Traditional metal braces for effective teeth alignment.",
    icon: Activity,
  },
  {
    category: "Orthodontics",
    name: "Ceramic Braces",
    slug: "ceramic-braces",
    description: "Discreet tooth-colored braces for a subtle straightening.",
    icon: Sparkles,
  },
  {
    category: "Orthodontics",
    name: "Clear Aligners",
    slug: "clear-aligners",
    description: "Removable invisible aligners for comfortable correction.",
    icon: Smile,
  },
  {
    category: "Pediatric Dentistry",
    name: "Kids Dental Care",
    slug: "kids-dental-care",
    description: "Gentle dental care designed for children and teens.",
    icon: Baby,
  },
  {
    category: "Pediatric Dentistry",
    name: "Fluoride Treatment",
    slug: "fluoride-treatment",
    description: "Strengthen enamel and prevent cavities in young teeth.",
    icon: Shield,
  },
  {
    category: "Pediatric Dentistry",
    name: "Sealants",
    slug: "sealants",
    description: "Protective coatings to shield molars from decay.",
    icon: Shield,
  },
  {
    category: "Oral Surgery",
    name: "Surgical Extraction",
    slug: "surgical-extraction",
    description: "Expert surgical removal of complex or impacted teeth.",
    icon: Scissors,
  },
  {
    category: "Oral Surgery",
    name: "Impacted Wisdom Tooth",
    slug: "impacted-wisdom-tooth",
    description: "Specialized surgery for deeply impacted wisdom teeth.",
    icon: Bone,
  },
  {
    category: "Preventive Care",
    name: "Scaling",
    slug: "scaling",
    description: "Deep cleaning below the gum line to prevent disease.",
    icon: Sparkles,
  },
  {
    category: "Preventive Care",
    name: "Polishing",
    slug: "polishing",
    description: "Smooth and shine teeth for a fresh, clean finish.",
    icon: Sun,
  },
  {
    category: "Preventive Care",
    name: "Oral Cancer Screening",
    slug: "oral-cancer-screening",
    description: "Early detection screening for peace of mind and health.",
    icon: Microscope,
  },
  {
    category: "Emergency Dentistry",
    name: "Toothache",
    slug: "toothache",
    description: "Rapid relief and treatment for sudden dental pain.",
    icon: Pill,
  },
  {
    category: "Emergency Dentistry",
    name: "Broken Tooth",
    slug: "broken-tooth",
    description: "Immediate care for chipped, cracked, or broken teeth.",
    icon: AlertTriangle,
  },
  {
    category: "Emergency Dentistry",
    name: "Dental Trauma",
    slug: "dental-trauma",
    description: "Urgent treatment for accidents and mouth injuries.",
    icon: Zap,
  },
];

export const servicesByCategory = services.reduce(
  (acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  },
  {} as Record<ServiceCategory, Service[]>
);

export function getServiceNames(): string[] {
  return services.map((s) => s.name);
}
