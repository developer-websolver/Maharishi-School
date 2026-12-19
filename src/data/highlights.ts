import {
  BookOpen,
  Bus,
  Compass,
  Flower2,
  GraduationCap,
  IndianRupee,
  Lightbulb,
  MonitorPlay,
  School,
  Sprout,
  Trophy,
  UserCheck,
  Wifi,
  type LucideIcon,
} from 'lucide-react'

export interface Highlight {
  title: string
  icon: LucideIcon
  /** Shown in the compact grid on the Home page. */
  featured?: boolean
}

export const HIGHLIGHTS: Highlight[] = [
  { title: 'Stress-free learning environment', icon: Sprout, featured: true },
  { title: 'Transcendental Meditation, Yoga & Pranayama', icon: Flower2, featured: true },
  { title: '21st-century skills', icon: Lightbulb, featured: true },
  { title: 'Personalised attention', icon: UserCheck, featured: true },
  { title: 'Interactive smart classrooms', icon: MonitorPlay, featured: true },
  { title: 'Well-equipped library & laboratories', icon: BookOpen, featured: true },
  { title: 'Extra-curricular & co-curricular activities', icon: Trophy, featured: true },
  { title: 'Experienced & trained teachers', icon: GraduationCap, featured: true },
  { title: 'Co-educational, CBSE-affiliated school', icon: School },
  { title: 'Career guidance', icon: Compass },
  { title: 'Moderate fee structure', icon: IndianRupee },
  { title: 'Wi-Fi-enabled campus', icon: Wifi },
  { title: 'School bus facility', icon: Bus },
]
