# Creator Brain OS

AI-powered creator operating system for content strategy, workflow management, creator intelligence, burnout prevention, scheduling, opportunity evaluation, and platform-aware creator coaching.

Package version: `0.1.0`

Current product milestone documentation: `v0.18`

## Project Vision

Creator Brain is a creator operating system designed to act as:

- Strategic Assistant
- Coach
- Producer
- Chief of Staff

The goal is not to replace creator talent.

The goal is to help creators:

- Make better decisions
- Stay consistent
- Avoid burnout
- Identify opportunities
- Improve their craft
- Balance ambition with reality

## Core Philosophy

Creator Brain should:

- Understand the creator
- Understand creator reality
- Understand content
- Understand opportunities
- Recommend actions

Creator Brain should not:

- Encourage trend chasing
- Replace creativity
- Optimize vanity metrics at the expense of sustainability
- Encourage burnout

## Decision Framework

Creator Brain turns raw information into operating judgment:

```text
Raw Data -> Intelligence -> Judgment -> Recommendation
```

The value of Creator Brain comes from judgment, not data collection. Raw creator data is only useful when it helps the product understand what is happening, why it matters, and what the creator should do next.

AI models can be replaced. The decision framework is the product.

## Installation

Install dependencies:

```bash
npm install
```

## Development

Run the local development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start the production server after building:

```bash
npm run start
```

Run linting:

```bash
npm run lint
```

## Tech Stack

Frontend:

- Next.js
- React
- TypeScript
- Tailwind CSS

Backend:

- Supabase
- PostgreSQL
- Supabase Auth

Architecture:

- Modular feature-based structure
- Persistent cloud storage
- User-scoped Row Level Security
- Rules-based intelligence layer
- AI-ready architecture

AI:

- OpenAI integration exists for content review workflows
- Core operating intelligence currently favors deterministic local rules first

## Current Architecture

### Creator Profile

Persistent creator identity system connected to Supabase.

Tracks:

- Creator name
- Platforms
- Content niche
- Brand voice
- Target audience
- Brand colors
- Canva links
- Asset links
- Content pillars
- Creator goals
- Creator notes

Purpose:

Provides long-term creator identity and brand context for personalization, strategy, and future assistant behavior.

### Creator Assessment

Persistent creator intelligence assessment connected to Supabase.

Tracks:

- Available creator hours
- Creator experience level
- Editing skill level
- Storytelling skill level
- Analytics skill level
- Audio editing skill level
- Graphics skill level
- Marketing skill level
- SEO skill level
- Technical device skill level
- Life constraints
- Burnout concerns
- Posting goals
- Monetization stage
- Creator struggles
- Gaming systems
- Streaming setup
- Capture card ownership
- External microphone ownership
- External camera ownership
- Stream gear
- Optional life and business context
- Sensitive context opt-out choices

Purpose:

Allows Creator Brain to evaluate creators holistically instead of treating all creators the same.

### Connected Platforms

Creator platform management system.

Supports:

- Platform connection tracking
- Duplicate prevention
- Connection status
- Platform detail pages
- Scalable future integrations

Current platforms:

- TikTok
- YouTube
- Twitch
- Instagram
- X / Twitter
- Facebook
- Kick
- Other custom platforms

Purpose:

Gives Creator Brain platform context so recommendations can become more specific to where the creator is actually building.

Future roadmap:

- OAuth authentication
- Analytics syncing
- Posting history
- API ingestion
- Platform-aware analysis

### Content Board

Workflow-based creator content management.

Supports:

- Ideas
- Drafting
- Editing
- Scheduled
- Posted

Tracks:

- Priorities
- Due dates
- Workflow stage
- AI analysis

Purpose:

Acts as the creator production pipeline and gives Creator Brain visibility into current workload, deadlines, and production pressure.

### Calendar System

Persistent creator scheduling system powered by Supabase.

Supports:

- Creator calendar events
- Scheduled content
- Completion tracking
- Event deletion
- Unified scheduling feed

Unified timeline architecture:

- Calendar events
- Content board due dates
- Future external calendars
- Future posting history

Purpose:

Helps Creator Brain understand schedule pressure, missed commitments, and whether recommendations are realistic.

Future roadmap:

- Google Calendar integration
- Apple Calendar integration
- Outlook integration
- Drag-and-drop scheduling
- Posting streaks
- Consistency scoring
- Burnout timeline analysis
- Schedule realism analysis
- AI schedule recommendations

### Creator Context

The assistant's operating context. This is not a brand profile.

Tracks:

- Creator type
- Primary goal
- Weekly capacity
- Primary platform
- Constraints
- Burnout triggers
- Success definition

Purpose:

Gives Creator Brain the reality layer it needs to balance ambition with capacity, constraints, and sustainability.

### Daily Check-In

Daily/session context capture for current operating reality.

Tracks:

- Daily capacity
- Daily notes
- Current operating condition

Purpose:

Ensures recommendations respond to today's reality instead of assuming every day has the same energy, time, and pressure.

### Creator State Engine

Deterministic intelligence layer that converts raw workspace data into operating state.

Produces:

- Workload pressure
- Burnout risk
- Calendar pressure
- Recommended mode
- Recommended first action
- Reason codes

Purpose:

Sits between raw data and the briefing layer. Raw data answers "what happened"; Creator State answers "what operating condition is the creator in?"

### Executive Briefing

The first post-login experience.

Includes:

- Executive summary
- Recommended decision
- Priority stack
- Recent signals
- Watch list

Purpose:

Replaces card-first dashboard thinking with briefing-first assistant thinking: what changed, what matters, what Creator Brain recommends, and what it needs from the creator.

### Content Intelligence V1

Structured creative direction for content items.

Tracks:

- Viewer promise
- Target audience
- Content format
- Readiness
- Creator confidence

Purpose:

Helps Creator Brain understand the creative intent behind content, not just workflow metadata.

### Trend Intelligence V1

Manual trend signal tracking and deterministic opportunity evaluation.

Tracks:

- Trend signals
- Opportunity scoring
- Audience fit
- Brand fit
- Platform fit
- Capacity-aware recommendations

Purpose:

Evaluates whether outside opportunities matter to this creator right now. The goal is opportunity evaluation, not trend chasing.

### AI Content Review

AI-assisted creator content analysis.

Analyzes:

- Hook strength
- Retention potential
- Content effectiveness

Includes:

- AI-generated analysis
- Local scoring engine
- Markdown-rendered feedback
- Content persistence

Purpose:

Supports creative craft improvement while keeping the creator's talent and judgment at the center.

### Onboarding System

Intelligent onboarding gate system.

Required onboarding flow:

- Creator Profile
- Connected Platforms
- Creator Assessment

Features:

- Completion tracking
- Redirect enforcement
- Progress architecture
- Future onboarding UI support

Purpose:

Ensures Creator Brain has enough creator context before advanced features unlock.

### Behavioral Intelligence Layer

Behavior snapshot and consistency intelligence.

Tracks:

- Creator consistency
- Missed schedules
- Workload pressure
- Creator momentum
- Schedule realism

Purpose:

Allows Creator Brain to evaluate creator behavior patterns over time instead of only storing scheduling data.

### Recommendation Engine

Grounded recommendation system based on:

- Consistency score
- Missed schedules
- Creator workload
- Creator capacity
- Creator momentum

Current architecture:

- Rules-based intelligence
- Deterministic recommendation generation

Future roadmap:

- AI-enhanced recommendations
- Creator-specific learning
- Predictive burnout analysis
- Adaptive creator coaching

### Database Architecture

Supabase PostgreSQL backend.

Current major tables:

- `creator_profiles`
- `creator_assessments`
- `connected_platforms`
- `content_items`
- `calendar_events`
- `creator_context`
- `daily_checkins`
- `content_intelligence`
- `trend_signals`

Security:

- Row Level Security enabled where current migrations define user-owned tables
- User-scoped access policies
- Auth-linked ownership

## Long-Term Vision

Creator Brain progresses toward an assistant layer built from connected intelligence systems:

```text
Creator Context
+
Daily Reality
+
Content Intelligence
+
Trend Intelligence
+
Creator Memory
+
Analytics Intelligence
+
Review & Coaching
=
Assistant Layer
```

## Future Assistant Vision

Example interaction:

```text
Good evening.

Since your last session:

- One content item moved forward
- One trend matches your audience
- Burnout risk is elevated

I recommend finishing your highest-leverage content item before starting new work.

Is there anything I should know before we begin?
```

The assistant is the final layer built on top of the intelligence systems. It should not be a generic chatbot. It should be a context-aware operating partner that understands creator reality, content direction, opportunities, constraints, and the current state of the business.

## Roadmap

### Phase 1 - Foundation (Complete)

- Authentication
- Creator Profile
- Creator Assessment
- Connected Platforms
- Calendar
- Creator Context
- Daily Check-In
- Creator State Engine

### Phase 2 - Content Understanding (In Progress)

- Executive Briefing
- Content Intelligence
- Trend Intelligence

### Phase 3 - Creator Memory (Planned)

Goals:

- Learn from recommendations
- Learn from outcomes
- Learn creator behavior patterns
- Build historical intelligence

Target milestone: `v0.19.x`

### Phase 4 - Review & Coaching (Planned)

- Thumbnail review
- Script review
- Clip review
- Production guidance
- Creative coaching

Target milestone: `v0.20.x`

### Phase 5 - Analytics Intelligence (Planned)

- Performance interpretation
- Pattern detection
- Opportunity detection
- Recommendation improvement

Target milestone: `v0.21.x`

### Phase 6 - Assistant Layer (Vision)

- Conversational operating system
- Context-aware guidance
- Session-based assistance
- Chief-of-staff style workflow

Target milestone: `v0.22.x+`
