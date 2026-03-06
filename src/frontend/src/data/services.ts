import {
  Activity,
  CalendarCheck,
  Dumbbell,
  Flower2,
  Heart,
  Package,
  Stethoscope,
  UserCheck,
  Users,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface StaticService {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  baseFeeINR: number;
  category: string;
  icon: LucideIcon;
  color: string;
  benefits: string[];
}

export const STATIC_SERVICES: StaticService[] = [
  {
    id: 1,
    name: "E Medical Consultation",
    description: "Online doctor consultations from the comfort of your home",
    longDescription:
      "Connect with experienced doctors through secure video calls. Get prescriptions, medical advice, and follow-up care without leaving home. Available 24/7 for urgent queries.",
    baseFeeINR: 500,
    category: "consultation",
    icon: Video,
    color: "from-teal-500 to-cyan-500",
    benefits: [
      "Certified MBBS & specialist doctors",
      "Instant video/audio consultation",
      "Digital prescriptions issued",
      "Secure & confidential sessions",
      "Follow-up reminders included",
    ],
  },
  {
    id: 2,
    name: "Yoga & Wellness Retreat",
    description: "Certified yoga instructors for personalized sessions at home",
    longDescription:
      "Experienced certified yoga instructors visit your home for personalized yoga sessions tailored to your health goals. From stress relief to chronic pain management.",
    baseFeeINR: 800,
    category: "wellness",
    icon: Flower2,
    color: "from-green-500 to-emerald-500",
    benefits: [
      "RYT-certified yoga instructors",
      "Customized yoga plans",
      "Meditation & pranayama included",
      "Nutrition guidance",
      "Weekly progress tracking",
    ],
  },
  {
    id: 3,
    name: "Physiotherapy",
    description:
      "Expert physiotherapy sessions at home for recovery & pain relief",
    longDescription:
      "Licensed physiotherapists provide rehabilitation and pain management therapy at your home. Ideal for post-injury recovery, chronic pain, and mobility improvement.",
    baseFeeINR: 1200,
    category: "therapy",
    icon: Activity,
    color: "from-blue-500 to-indigo-500",
    benefits: [
      "BPT/MPT qualified therapists",
      "Advanced equipment available",
      "Customized rehab programs",
      "Sports & orthopedic specialists",
      "Electrotherapy & manual therapy",
    ],
  },
  {
    id: 4,
    name: "Home Nurse",
    description: "Trained nurses for round-the-clock professional care at home",
    longDescription:
      "Qualified registered nurses provide comprehensive in-home medical care. Available for post-surgical care, IV therapy, wound dressing, and chronic disease management.",
    baseFeeINR: 1500,
    category: "nursing",
    icon: UserCheck,
    color: "from-pink-500 to-rose-500",
    benefits: [
      "Registered Nurses (RN/GNM)",
      "Medication administration",
      "Wound care & dressing",
      "Vital signs monitoring",
      "24-hour availability",
    ],
  },
  {
    id: 5,
    name: "Personal Trainer & Diet",
    description: "Fitness training and personalized diet planning at home",
    longDescription:
      "Certified personal trainers and dieticians visit your home to create customized fitness and nutrition programs. Achieve your health goals with expert guidance.",
    baseFeeINR: 900,
    category: "fitness",
    icon: Dumbbell,
    color: "from-orange-500 to-amber-500",
    benefits: [
      "Certified fitness trainers",
      "Personalized workout plans",
      "Dietitian meal planning",
      "Body composition analysis",
      "Progress tracking app",
    ],
  },
  {
    id: 6,
    name: "Post Surgery Care",
    description: "Expert post-operative care and recovery support at home",
    longDescription:
      "Specialized nurses and care coordinators provide comprehensive post-surgical care at home. Includes wound care, medication management, and rehabilitation support.",
    baseFeeINR: 2000,
    category: "surgery",
    icon: Stethoscope,
    color: "from-violet-500 to-purple-500",
    benefits: [
      "ICU-trained nursing staff",
      "Wound care & suture removal",
      "Medication management",
      "Physiotherapy coordination",
      "Daily doctor tele-consultation",
    ],
  },
  {
    id: 7,
    name: "Palliative Care",
    description: "Compassionate specialized care for serious illness patients",
    longDescription:
      "Dedicated palliative care team provides compassionate, holistic care for patients with serious illness. Focus on comfort, dignity, and quality of life with family support.",
    baseFeeINR: 2500,
    category: "palliative",
    icon: Heart,
    color: "from-red-500 to-rose-500",
    benefits: [
      "Specialized palliative nurses",
      "Pain & symptom management",
      "Emotional & psychological support",
      "Family counseling services",
      "24/7 care coordinator",
    ],
  },
  {
    id: 8,
    name: "Elderly Care",
    description:
      "Dedicated professional care and companionship for senior citizens",
    longDescription:
      "Trained care companions provide comprehensive elderly care including daily activities assistance, medication reminders, physiotherapy, and companionship for senior citizens.",
    baseFeeINR: 1800,
    category: "elderly",
    icon: Users,
    color: "from-yellow-500 to-amber-400",
    benefits: [
      "Trained elder care specialists",
      "Daily activities assistance",
      "Medication management",
      "Cognitive stimulation activities",
      "Fall prevention programs",
    ],
  },
  {
    id: 9,
    name: "Medical Equipments",
    description: "Medical equipment rental, supply, and home delivery services",
    longDescription:
      "Wide range of medical equipment available for rent or purchase with home delivery. Includes wheelchairs, oxygen concentrators, hospital beds, and monitoring devices.",
    baseFeeINR: 500,
    category: "equipment",
    icon: Package,
    color: "from-slate-500 to-gray-500",
    benefits: [
      "Wide equipment catalog",
      "Rent or purchase options",
      "Same-day home delivery",
      "Setup & training provided",
      "Maintenance & support",
    ],
  },
  {
    id: 10,
    name: "Medical Event Planning",
    description:
      "Professional medical camps, health drives, and event management",
    longDescription:
      "End-to-end management of health camps, medical awareness drives, corporate health check-ups, and community health events across India.",
    baseFeeINR: 10000,
    category: "events",
    icon: CalendarCheck,
    color: "from-teal-500 to-green-500",
    benefits: [
      "Experienced event coordinators",
      "Doctor & specialist arrangement",
      "Equipment & logistics management",
      "Health screening camps",
      "Corporate wellness programs",
    ],
  },
];

export const CITIES = [
  "Delhi",
  "Noida",
  "Gurgaon",
  "Chandigarh",
  "Patna",
  "Moradabad",
  "Other",
];
