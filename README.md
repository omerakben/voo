# Pomodoro Timer

A beautiful and functional Pomodoro timer built with Next.js 15+ and Tailwind CSS.

## Features

### ✅ Implemented

- **Timer Display**: Circular progress indicator with session-specific colors
- **Timer Controls**: Play/pause, reset, and skip functionality
- **Session Management**: Automatic progression through work and break sessions
- **Dark/Light Theme**: Toggle between dark and light modes
- **Progress Tracking**: Visual dots showing session progress
- **Statistics**: Track completed pomodoros and session types
- **Keyboard Shortcuts**:
  - `Spacebar` - Start/pause timer
  - `R` - Reset timer
  - `S` - Skip current session
- **Notifications**: Browser notifications when sessions complete
- **Responsive Design**: Works on desktop and mobile devices
- **Page Title Updates**: Shows remaining time in browser tab

### 🚧 In Progress

- Settings modal for customizing timer durations
- Task management system
- PWA support

## Technology Stack

- **Framework**: Next.js 15+ with App Router
- **Frontend**: React 19+ with TypeScript 5+
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with localStorage persistence
- **Icons**: Lucide React
- **Build Tool**: Turbopack

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Architecture

### Component Structure

```text
src/
├── components/
│   ├── ui/
│   │   └── Button.tsx          # Reusable button component
│   ├── timer/
│   │   ├── TimerDisplay.tsx    # Circular progress timer
│   │   ├── TimerControls.tsx   # Play/pause/reset/skip controls
│   │   ├── SessionTypeIndicator.tsx # Progress dots and stats
│   │   └── PomodoroTimer.tsx   # Main timer orchestrator
│   └── layout/
│       └── Header.tsx          # App header with theme toggle
├── stores/
│   ├── timer-store.ts          # Timer state management
│   └── settings-store.ts       # App settings
├── types/
│   └── index.ts               # TypeScript type definitions
└── utils/
    ├── cn.ts                  # Class name utilities
    ├── time.ts               # Time formatting utilities
    └── notifications.ts       # Browser notification helpers
```

### State Management

- **Timer Store**: Manages timer state, session progression, and controls
- **Settings Store**: Handles user preferences and timer durations
- **Persistence**: All state is automatically saved to localStorage

### Design System

- **Colors**: Session-specific color schemes (red for work, green for short break, blue for long break)
- **Typography**: Inter font with responsive sizing
- **Spacing**: Consistent spacing scale using Tailwind
- **Animations**: Smooth transitions and hover effects

## Customization

### Timer Durations

Default durations (customizable via settings):

- Work sessions: 25 minutes
- Short breaks: 5 minutes
- Long breaks: 15 minutes
- Long break interval: Every 4 sessions

### Theme Colors

The app automatically adapts colors based on session type:

- **Work sessions**: Red theme (`bg-red-500`, `text-red-600`)
- **Short breaks**: Green theme (`bg-green-500`, `text-green-600`)
- **Long breaks**: Blue theme (`bg-blue-500`, `text-blue-600`)

## Keyboard Shortcuts

| Key     | Action                |
| ------- | --------------------- |
| `Space` | Start/pause timer     |
| `R`     | Reset current session |
| `S`     | Skip to next session  |

## Browser Support

- Modern browsers with ES2020+ support
- Progressive Web App features (planned)
- Notification API support for session alerts

## Performance

- **Bundle Size**: Main bundle ~16kB, First Load JS ~129kB
- **Core Web Vitals**: Optimized for LCP, CLS, and INP
- **Server Components**: Leverages Next.js server components where possible
- **Type Safety**: 100% TypeScript coverage with strict mode

## Development

### Build Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Type Checking

```bash
npm run type-check  # Run TypeScript compiler
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and type checking
5. Submit a pull request

## License

MIT License - see LICENSE file for details
