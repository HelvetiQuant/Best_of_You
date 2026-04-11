# Architecture Diagram - Natalia Autism App

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           NATALIA AUTISM APP                                  │
│                    (React Native + Expo + TypeScript)                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐│
│  │   HOME       │───▶│   SELECT     │───▶│    GAME      │───▶│   SUCCESS    ││
│  │   SCREEN     │    │   SCREEN     │    │   SCREEN     │    │   SCREEN     ││
│  └──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘│
│         │                                       │                           │
│         ▼                                       ▼                           │
│  ┌──────────────┐                       ┌──────────────┐                   │
│  │  SETTINGS    │                       │ HELP OVERLAY │                   │
│  │   SCREEN     │                       │              │                   │
│  └──────────────┘                       └──────────────┘                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              STATE MANAGEMENT                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌──────────────────────────────────────────────────────────────────┐     │
│   │                    AppContext (React Context)                   │     │
│   ├──────────────────────────────────────────────────────────────────┤     │
│   │  • UserProfile (language, difficulty, preferences)               │     │
│   │  • UserProgress (completed sentences, success rates)             │     │
│   │  • Categories (animals, transport, food, home, emotions)         │     │
│   │  • CurrentSession (stateful navigation)                        │     │
│   └──────────────────────────────────────────────────────────────────┘     │
│                                                                             │
│   ┌──────────────────┐        ┌──────────────────┐                       │
│   │  AsyncStorage    │        │   DONNA MCP      │                       │
│   │  (Local Persist) │        │   (AI Service)   │                       │
│   └──────────────────┘        └──────────────────┘                       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            AI SERVICES LAYER                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌────────────────────────────────────────────────────────────────┐     │
│   │                     DONNA MCP Client                            │     │
│   │              http://localhost:5000 (local server)               │     │
│   ├────────────────────────────────────────────────────────────────┤     │
│   │  • Content Generation (sentences, words, prompts)              │     │
│   │  • Image Prompt Generation (for Stable Diffusion)              │     │
│   │  • Real-time Adaptation (difficulty adjustment)                │     │
│   │  • Privacy: 100% local, no cloud                               │     │
│   └────────────────────────────────────────────────────────────────┘     │
│                                                                             │
│   ┌────────────────────────────────────────────────────────────────┐     │
│   │                  LLM Service (with Fallback)                  │     │
│   ├────────────────────────────────────────────────────────────────┤     │
│   │  IF DONNA available: Use AI-generated content                  │     │
│   │  IF DONNA offline: Use template-based content                  │     │
│   └────────────────────────────────────────────────────────────────┘     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         ACCESSIBILITY LAYER                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐   │
│   │   Haptics   │  │   Speech    │  │   Sound     │  │   Visual Design │   │
│   │  (Expo)     │  │  (Expo)     │  │  (Expo AV)  │  │  (Apple-style)  │   │
│   │             │  │             │  │             │  │                 │   │
│   │ • 50ms vibe │  │ • TTS EN/IT │  │ • Positive  │  │ • Pastel colors │   │
│   │ • Feedback  │  │ • Rate 0.7  │  │ • No sudden │  │ • 60px touch    │   │
│   │ • Light/Med │  │ • Localized │  │   sounds    │  │ • Soft anim     │   │
│   └─────────────┘  └─────────────┘  └─────────────┘  └─────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

## Data Flow

```
User Interaction
       │
       ▼
┌──────────────┐
│   Screen     │
│  Component   │
└──────────────┘
       │
       ▼
┌──────────────┐     ┌──────────────┐
│   Context    │◄────│  AsyncStorage│
│   (State)    │     │  (Persist)   │
└──────────────┘     └──────────────┘
       │
       ├────────────────┐
       ▼                ▼
┌──────────────┐ ┌──────────────┐
│   DONNA MCP  │ │  TTS/Speech  │
│   (AI Logic) │ │  (Audio Out) │
└──────────────┘ └──────────────┘
       │                │
       ▼                ▼
┌──────────────┐ ┌──────────────┐
│  Generated   │ │   Haptics    │
│  Content     │ │  (Feedback)  │
└──────────────┘ └──────────────┘
```

## Component Hierarchy

```
App.tsx
├── NavigationContainer
│   └── Stack.Navigator
│       ├── HomeScreen
│       │   └── CategoryCard[]
│       ├── SentenceSelectScreen
│       │   └── SentenceCard[]
│       ├── GameScreen
│       │   ├── TargetImage
│       │   ├── WordNode[]
│       │   ├── ProgressBar
│       │   └── HelpButton ──▶ HelpOverlay
│       ├── SuccessScreen
│       └── SettingsScreen
│
├── AppProvider (Context)
│   ├── State: UserProfile
│   ├── State: UserProgress[]
│   └── State: AppData
│
└── I18nextProvider
    ├── en.json
    └── it.json
```

## File Structure

```
autism_app/
├── 📱 APP CORE
│   ├── App.tsx                    # Root navigation
│   ├── package.json               # Dependencies
│   ├── tsconfig.json              # TypeScript config
│   ├── babel.config.js            # Babel setup
│   └── app.json                   # Expo configuration
│
├── 📂 src/
│   ├── screens/                   # 5 main screens
│   │   ├── HomeScreen.tsx
│   │   ├── SentenceSelectScreen.tsx
│   │   ├── GameScreen.tsx
│   │   ├── SuccessScreen.tsx
│   │   └── SettingsScreen.tsx
│   │
│   ├── components/                # Reusable UI
│   │   ├── WordNode.tsx           # Interactive word pill
│   │   ├── HelpOverlay.tsx        # Progressive help
│   │   └── ProgressBar.tsx        # Session progress
│   │
│   ├── services/                  # Business logic
│   │   ├── donnaMCPClient.ts     # AI client
│   │   ├── llmService.ts         # Content generation
│   │   └── adaptiveEngine.ts     # [SUGGERITO] Adaptive difficulty
│   │
│   ├── hooks/                     # React hooks
│   │   ├── useDonna.ts           # DONNA integration
│   │   └── useAdaptive.ts        # [SUGGERITO] Adaptive logic
│   │
│   ├── context/                   # State management
│   │   └── AppContext.tsx        # Global state
│   │
│   ├── data/                      # Static data
│   │   └── seedData.ts           # EN/IT content
│   │
│   ├── types/                     # TypeScript types
│   │   └── index.ts
│   │
│   └── i18n/                      # Internationalization
│       ├── index.ts
│       └── locales/
│           ├── en.json
│           └── it.json
│
├── 📊 docs/                       # Documentation
│   ├── ARCHITECTURE_DIAGRAM.md    # This file
│   ├── RESEARCH_ABSTRACTS.md      # Scientific papers
│   └── SUGGERIMENTI_IMPLEMENTAZIONE.md  # Feature suggestions
│
└── 🎨 assets/                     # Static assets
    ├── images/                    # [TODO] Category images
    ├── audio/                     # [TODO] EN/IT audio
    └── fonts/                     # [TODO] Custom fonts
```

## Color Palette (Autism-Friendly)

```
┌────────────────────────────────────────────────────────────────┐
│                    PASTEL COLOR SYSTEM                         │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Animals:    #A8D8EA (Light Blue)    🐕 ────────────▶         │
│  Transport:  #FFB6B9 (Soft Pink)    🚗 ────────────▶         │
│  Food:       #FFEAA7 (Warm Yellow)   🍎 ────────────▶         │
│  Home:       #DFE6E9 (Cool Gray)     🏠 ────────────▶         │
│  Emotions:   #E2D5F8 (Soft Purple)   😊 ────────────▶         │
│                                                                │
│  Background: #F5F5F7 (Apple Light Gray)                        │
│  Text:       #1C1C1E (Near Black)                              │
│  Success:    #34C759 (Apple Green)                             │
│  Error:      #FF3B30 (Apple Red)                               │
│  Accent:     #007AFF (Apple Blue)                             │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## Navigation Flow

```
                    ┌──────────────┐
         ┌─────────│    HOME      │──────────┐
         │         │   SCREEN     │          │
         │         └──────────────┘          │
         │                │                  │
    Settings◄─────────────┼─────────────►Categories
         │                │                  │
         │         ┌──────▼──────┐          │
         │         │   SELECT    │          │
         │         │   SCREEN    │          │
         │         └──────┬──────┘          │
         │                │                 │
         │         ┌──────▼──────┐         │
         │         │    GAME     │         │
         │         │   SCREEN    │◄────────Help
         │         └──────┬──────┘         │
         │                │                 │
         │         ┌──────▼──────┐         │
         │         │   SUCCESS   │         │
         │         │   SCREEN    │         │
         │         └──────┬──────┘         │
         │                │                │
         └────────Replay/Next/Home─────────┘
```

## AI Integration Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                     AI CONTENT GENERATION                         │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│   1. USER REQUEST                                                 │
│      "Genera frase su animali, difficoltà 2"                     │
│                    │                                              │
│                    ▼                                              │
│   2. LLM SERVICE                                                  │
│      ┌────────────────────────────────────┐                    │
│      │  Check DONNA server availability   │                    │
│      └─────────────────┬──────────────────┘                    │
│                        │                                          │
│           ┌────────────┴────────────┐                           │
│           │                           │                           │
│      ONLINE ▼                    OFFLINE▼                         │
│   ┌──────────────┐           ┌──────────────┐                   │
│   │  DONNA MCP   │           │   Fallback   │                   │
│   │  Generate    │           │  Templates   │                   │
│   │  AI Content  │           │  Static Data │                   │
│   └──────────────┘           └──────────────┘                   │
│           │                           │                           │
│           └────────────┬──────────────┘                           │
│                        ▼                                          │
│   3. RESPONSE                                                     │
│      ┌────────────────────────────────────┐                       │
│      │  {                                 │                       │
│      │    sentence: "The cat sleeps",    │                       │
│      │    words: [...],                  │                       │
│      │    tree: {...},                   │                       │
│      │    helpLevels: [...]              │                       │
│      │  }                                │                       │
│      └────────────────────────────────────┘                       │
│                        │                                          │
│                        ▼                                          │
│   4. CACHE & DISPLAY                                              │
│      ┌──────────┐    ┌──────────┐                                │
│      │  Store   │───▶│  Render  │                                │
│      │  Local   │    │  UI      │                                │
│      └──────────┘    └──────────┘                                │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

## Security & Privacy

```
┌──────────────────────────────────────────────────────────────────┐
│                    PRIVACY-FIRST ARCHITECTURE                     │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ✅ LOCAL-ONLY DATA                                               │
│     • AsyncStorage (device only)                                  │
│     • No cloud sync by default                                    │
│     • No analytics/tracking                                       │
│                                                                   │
│  ✅ AI PROCESSING                                                 │
│     • DONNA server on localhost                                   │
│     • No data leaves the device                                   │
│     • Models <2GB (mobile-friendly)                                │
│                                                                   │
│  ✅ PARENTAL CONTROL                                              │
│     • PIN protection (opzionale)                                  │
│     • Export dati in formato standard                             │
│     • Audit log delle sessioni                                    │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

*Architecture Version: 1.0*
*Created: 10 April 2026*
*Project: Natalia Autism App - HelvetiQuant*
