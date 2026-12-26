import { Code2, Palette, Megaphone, BarChart3, Landmark, Headphones, HeartPulse, TrendingUp, Briefcase } from 'lucide-react'

const map = { Code2, Palette, Megaphone, BarChart3, Landmark, Headphones, HeartPulse, TrendingUp }

export default function CategoryIcon({ name, size = 22 }) {
  const Icon = map[name] || Briefcase
  return <Icon size={size} />
}
