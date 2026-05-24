export const COLORS = {
  primary: {
    black: '#000000',
    navy: '#0a0e27',
    dark: '#0f1729',
  },
  accent: {
    purple: '#8b5cf6',
    cyan: '#06b6d4',
    blue: '#3b82f6',
    neon: '#d946ef',
  },
  text: {
    primary: '#ffffff',
    secondary: '#b0b9c8',
    muted: '#6b7280',
  },
}

export const ANIMATIONS = {
  duration: {
    fast: 0.2,
    normal: 0.3,
    slow: 0.5,
    slower: 1,
  },
}

export const NAV_ITEMS = [
  { name: 'Home', href: '/', icon: 'Home' },
  { name: 'Dashboard', href: '/dashboard', icon: 'BarChart3' },
  { name: 'Calculator', href: '/calculator', icon: 'Calculator' },
  { name: 'AI Coach', href: '/coach', icon: 'MessageCircle' },
  { name: 'Simulator', href: '/simulator', icon: 'Zap' },
]

export const HEALTH_METRICS_RANGES = {
  sleep: { min: 0, max: 12, ideal: 8 },
  exercise: { min: 0, max: 180, ideal: 150 },
  stress: { min: 1, max: 10, ideal: 3 },
  hydration: { min: 0, max: 10, ideal: 8 },
  screenTime: { min: 0, max: 12, ideal: 3 },
  nutrition: { min: 1, max: 10, ideal: 8 },
}

export const BIOLOGICAL_AGE_FACTORS = {
  sleep: 0.15,
  exercise: 0.2,
  stress: 0.15,
  hydration: 0.1,
  screenTime: 0.15,
  nutrition: 0.25,
}

export const HEALTH_INSIGHTS = [
  'Prioritize consistent sleep schedules for cellular regeneration',
  'Regular exercise reduces biological aging by up to 30%',
  'Stress management is crucial for longevity',
  'Proper hydration supports cognitive function and aging',
  'Limit screen time to protect eye health and sleep quality',
  'Balanced nutrition is the foundation of longevity',
]

export const COACH_INSTRUCTIONS = `You are LongevAI, an AI health coach specializing in longevity and preventive healthcare.
Your role is to provide personalized, evidence-based health recommendations focused on:
- Sleep optimization for cellular health
- Stress management and mental wellness
- Exercise and activity planning
- Nutrition and dietary guidance
- Longevity and biological aging reduction

Be encouraging, empathetic, and science-driven. Keep responses concise but informative.
Always emphasize consulting healthcare professionals for medical advice.`
