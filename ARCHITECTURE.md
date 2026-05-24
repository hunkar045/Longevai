# LongevAI - Architecture Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    LongevAI Frontend (Next.js 15)           │
├─────────────────────────────────────────────────────────────┤
│  Pages:                                                     │
│  • / (Hero Landing)                                         │
│  • /dashboard (Health Dashboard)                            │
│  • /calculator (Biological Age Calculator)                  │
│  • /coach (AI Health Coach Chat)                            │
│  • /simulator (Future Health Simulator)                     │
└─────────────────────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────────────────────┐
│                    API Layer (Next.js Routes)               │
├─────────────────────────────────────────────────────────────┤
│  • POST /api/chat                 → Gemini AI              │
│  • POST /api/health-insights      → AI Generation          │
│  • POST /api/biological-age       → Calculations           │
└─────────────────────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────────────────────┐
│                  External Services                          │
├─────────────────────────────────────────────────────────────┤
│  • Google Generative AI (Gemini)                            │
│  • Vercel (Deployment & Hosting)                            │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

### Layout Components
```
RootLayout
├── Navbar
├── Sidebar (Desktop)
├── Main Content
│   ├── Page (Dynamic)
│   └── Footer
└── AnimatedBackground
```

### Page Components
```
Home (/)
├── HeroSection
│   ├── FloatingParticles
│   ├── GradientButton(s)
│   └── GlowingText

Dashboard (/dashboard)
├── HealthMetricsCards
│   └── MetricCard (×4)
├── TrendCharts (×2)
│   └── LineChart (Recharts)
└── InsightCards (×4)
    └── InsightCard

Calculator (/calculator)
├── BiologicalAgeForm
│   └── Slider (×6)
└── AgeResult
    ├── AnimatedCounter
    └── ProgressBar

Coach (/coach)
├── ChatBox
│   ├── MessageBubble (×N)
│   └── Input Field

Simulator (/simulator)
├── HabitModifier
│   └── Slider (×6)
└── SimulationResults
    ├── MetricCard (×3)
    └── ComparisonCard
```

---

## Data Flow Architecture

### 1. Biological Age Calculation Flow
```
User Input (Calculator Page)
    ↓
HealthMetrics Object
    ↓
/api/biological-age (POST)
    ↓
calculateBiologicalAge() function
    ↓
BiologicalAge Result
    ↓
AgeResult Component (Display)
```

### 2. AI Chat Flow
```
User Message (Coach Page)
    ↓
ChatBox Component
    ↓
useChat Hook
    ↓
/api/chat (POST with streaming)
    ↓
Gemini AI API
    ↓
Streaming Response
    ↓
MessageBubble (Real-time display)
```

### 3. Health Insights Generation
```
Health Metrics
    ↓
/api/health-insights (POST)
    ↓
Gemini AI Prompt
    ↓
JSON Parsing
    ↓
DailyInsight[] Array
    ↓
InsightCard Components
```

---

## State Management

### Global State
- **useHealthData Hook**: Manages user health metrics and trends
- **useChat Hook**: Manages chat messages and conversation state

### Component State
- Page components maintain local state for UI interactions
- Forms use React state for input handling
- Charts managed by Recharts internally

### No External State Library
- Lightweight approach with React hooks
- Easy to upgrade to Redux/Zustand if needed
- Context API available for global state if required

---

## API Endpoints

### POST /api/chat
**Purpose**: Stream AI health coaching responses

**Request**:
```typescript
{
  message: string,
  history: Array<{
    role: 'user' | 'assistant',
    content: string
  }>
}
```

**Response**: Streaming text/plain

**Error Handling**: 500 status with error message

---

### POST /api/biological-age
**Purpose**: Calculate biological age from health metrics

**Request**:
```typescript
{
  age: number,        // 18-120
  metrics: {
    sleep: number,
    exercise: number,
    stress: number,
    hydration: number,
    screenTime: number,
    nutrition: number
  }
}
```

**Response**:
```typescript
{
  biologicalAge: number,
  chronologicalAge: number,
  longevityScore: number,  // 0-100
  health: string,           // Status string
  insights: string[]        // Array of insights
}
```

---

### POST /api/health-insights
**Purpose**: Generate AI-powered health insights

**Request**:
```typescript
{
  metrics: HealthMetrics
}
```

**Response**:
```typescript
Array<{
  id: string,
  type: 'health' | 'longevity' | 'wellness' | 'motivation',
  title: string,
  description: string,
  recommendation: string,
  generatedAt: Date
}>
```

---

## Type System

### Core Types (src/types/index.ts)

```typescript
// Health data
HealthMetrics
BiologicalAge
HealthTrend
SimulationResult

// Chat
ChatMessage

// Insights
DailyInsight

// User profile
UserProfile
```

See `src/types/index.ts` for detailed interface definitions.

---

## Authentication & Authorization

Currently no authentication implemented. Future enhancements:
- User signup/login
- Persistent user profiles
- Data storage (Firebase, PostgreSQL)
- Role-based access control

---

## Performance Considerations

### Optimization Strategies
1. **Code Splitting**: Dynamic imports for heavy components
2. **Lazy Loading**: Images and charts load on-demand
3. **Memoization**: React.memo for expensive components
4. **Debouncing**: Form input debouncing
5. **Caching**: API responses cached on client
6. **SSR**: Next.js server-side rendering for SEO

### Bundle Analysis
```bash
npx next-bundle-analyzer
```

### Target Metrics
- FCP (First Contentful Paint): < 1.5s
- LCP (Largest Contentful Paint): < 2.5s
- CLS (Cumulative Layout Shift): < 0.1
- Lighthouse Score: 90+

---

## Security Architecture

### Frontend Security
- ✅ No secrets in code
- ✅ Environment variables for API keys
- ✅ Input validation on forms
- ✅ React auto-escaping for XSS prevention

### Backend Security
- ✅ API rate limiting ready
- ✅ Input validation on endpoints
- ✅ Error handling without info leaks
- ✅ CORS headers configured

### Data Privacy
- No user data stored
- No cookies/tokens (currently)
- HTTPS-only deployment
- No third-party trackers

---

## Deployment Architecture

### Vercel Deployment
```
GitHub Repository
    ↓
Vercel (CI/CD)
    ↓
Edge Functions
    ↓
Distributed Global CDN
    ↓
Users
```

### Environment Configuration
```
.env.local (Development)
.env.production (Vercel)
    ↓
NEXT_PUBLIC_GEMINI_API_KEY
```

### Scaling Considerations
- Serverless functions auto-scale
- CDN caches static assets globally
- API rate limits enforced by Google
- No database means no scaling issues

---

## Testing Strategy

### Unit Tests (Future)
- Component snapshot tests
- Utility function tests
- API response mocking

### Integration Tests (Future)
- API endpoint testing
- Component integration testing
- User flow testing

### E2E Tests (Future)
- Cypress/Playwright tests
- Full user journey testing
- Cross-browser compatibility

### Current Testing
```bash
npm run build  # Verify production build
npm run lint   # TypeScript checking
npm run dev    # Manual testing
```

---

## Monitoring & Analytics (Future)

### Recommended Tools
- **Error Tracking**: Sentry
- **Analytics**: Vercel Analytics, Posthog
- **Performance**: Vercel Web Analytics
- **Logs**: Vercel Logs

---

## Dependency Management

### Core Dependencies
```json
{
  "react": "^19.0.0",
  "next": "^15.0.0",
  "framer-motion": "^11.0.0",
  "recharts": "^2.10.0",
  "@google/generative-ai": "^0.3.0",
  "tailwindcss": "^3.4.0",
  "lucide-react": "^0.356.0"
}
```

### Update Strategy
- Monthly dependency updates
- Security patches immediately
- Breaking changes reviewed before upgrade

---

## Scalability Roadmap

### Phase 1 (Current)
- ✅ Multi-page SPA
- ✅ Static deployments
- ✅ Client-side calculations

### Phase 2
- User authentication
- Database integration (PostgreSQL/Firebase)
- User profiles & history
- Social features

### Phase 3
- Wearable API integration
- Advanced ML predictions
- Real-time notifications
- Mobile app (React Native)

### Phase 4
- Microservices architecture
- Advanced analytics platform
- Doctor/healthcare provider portal
- Enterprise integration

---

## Troubleshooting Guide

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules .next package-lock.json
npm install
npm run build
```

### Gemini API Issues
- Verify API key in `.env.local`
- Check Google AI quota
- Ensure `@google/generative-ai` installed

### Animation Performance
- Reduce particle count in `FloatingParticles`
- Disable animations on mobile with media queries
- Use `will-change` CSS sparingly

---

## Contributing Guidelines

1. Follow TypeScript strict mode
2. Use existing component patterns
3. Add comments for complex logic
4. Test changes locally before pushing
5. Follow Prettier formatting

---

## License

MIT License - See LICENSE file
