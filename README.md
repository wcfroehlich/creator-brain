# Creator Brain OS

**v0.18 | Active prototype**

Creator Brain is an AI-powered creator operating system designed to bring content strategy, workflow management, creator intelligence, scheduling, platform analytics, and creator wellness into one connected system.

Rather than treating content planning, analytics, scheduling, and creator health as separate tools, Creator Brain is being designed around a persistent creator context that can inform recommendations over time.

## What I'm Building

Creator Brain combines a traditional application layer with deterministic intelligence and LLM-assisted analysis. The project currently includes persistent user data, workflow tracking, behavioral signals, creator-capacity modeling, AI content review, and early platform integration work.

The design goal is practical: **help creators decide what to make, manage the work required to make it, understand what is working, and recognize when their workload is becoming unsustainable.**

## Current Capabilities

### Creator Identity & Assessment
- Persistent creator profiles backed by Supabase
- Platforms, niche, brand voice, audience, content pillars, goals, brand assets, and notes
- Creator skill and experience assessment
- Available-hours and workload context
- Equipment and production setup tracking
- Optional life/business context with opt-out tracking

### Content Operations
- Content board with Ideas, Drafting, Editing, Scheduled, and Posted stages
- Priorities and due dates
- AI analysis attached to content items
- Workflow-stage tracking
- Content bottleneck and workload intelligence

### AI Content Review
- OpenAI-powered content analysis through a server-side API route
- Structured analysis of hooks, retention, emotional engagement, and optimization opportunities
- Prompt-controlled Markdown output
- Rules/heuristics alongside LLM-assisted analysis rather than relying on model output alone

### Creator Intelligence
- Dynamic dashboard for active, scheduled, posted, overdue, and high-priority work
- Creator health and workflow-pressure signals
- Behavioral history and consistency tracking
- Momentum and burnout trend logic
- Recommendation and recovery logic
- Health states including Healthy Pace, Moderate Strain, Burnout Risk, and Critical Overload

### Calendar & Scheduling
- Persistent Supabase-backed creator events
- Content due dates and calendar events in a unified timeline
- Completion tracking and event deletion
- Monthly calendar view
- Source-aware scheduling data

### Platform Integration
- Connected-platform management and duplicate prevention
- Support structure for TikTok, YouTube, Twitch, Instagram, X/Twitter, Facebook, Kick, and custom platforms
- YouTube OAuth and analytics integration work in progress
- Architecture intended to support future platform APIs and analytics ingestion

### Authentication & Data
- Supabase authentication
- Protected routes and persistent sessions
- PostgreSQL-backed application data
- Row Level Security
- User-scoped access policies and auth-linked ownership

## Architecture

```text
Creator
  |
  +-- Profile & Assessment
  +-- Connected Platforms
  +-- Content Board
  +-- Calendar
  |
  v
Persistent Context (Supabase / PostgreSQL)
  |
  +-- Workflow & Behavioral Intelligence
  +-- Rules / Heuristics
  +-- LLM-Assisted Content Analysis
  |
  v
Dashboard, Creator Coach & Recommendations
```

The architecture intentionally separates deterministic application logic from LLM-assisted features. AI is used where generative analysis adds value, while scoring, state, workflow, and behavioral logic can remain inspectable and predictable.

## Tech Stack

**Frontend**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

**Backend & Data**
- Supabase
- PostgreSQL
- Supabase Auth / SSR
- Next.js server routes

**AI**
- OpenAI API
- Structured prompt design
- Local rules and heuristic intelligence

**Development**
- Git / GitHub
- Modular feature-based architecture

## Data Model

Current application data includes:

- `creator_profiles`
- `creator_assessments`
- `connected_platforms`
- `content_items`
- `calendar_events`

The project uses authenticated ownership and Row Level Security to keep user data scoped to the appropriate account.

## Design Principles

### AI should assist judgment, not replace it
Creator Brain combines LLM output with application rules and creator context. Generated output is treated as one part of the decision system rather than an unquestioned answer.

### Context matters
A creator with five available hours per week should not receive the same recommendations as someone working full-time on content. The system is designed to incorporate capacity, experience, goals, workload, and behavioral history.

### Creator health is operational data
Missed schedules, workload pressure, momentum, and consistency can be useful signals. Creator Brain treats sustainability as part of content operations instead of an afterthought.

### One connected system beats disconnected tools
Profile data, content workflow, scheduling, platform information, analytics, and recommendations are intended to feed the same long-term intelligence layer.

## Roadmap

Near-term development includes:

- Deeper calendar intelligence and schedule-realism analysis
- Posting consistency and missed-schedule detection
- Expanded behavioral and burnout indicators
- Creator-specific recommendation improvements
- Platform analytics ingestion
- Performance trend analysis and posting-time insights
- Expanded Creator Coach functionality
- Content-performance memory and pattern recognition
- Additional calendar and creator-platform integrations

## Project Status

Creator Brain is an **active prototype**, not a finished commercial product. Some intelligence is currently deterministic/rules-based, some features use LLM-assisted analysis, and several external integrations remain under development.

That distinction is intentional: features are being built and validated incrementally rather than represented as complete before they are functional.

## Security Notes

- Environment files are excluded from source control.
- API credentials are read from environment variables rather than hard-coded into the repository.
- Supabase Row Level Security and user-scoped policies are part of the data architecture.
- External OAuth and platform integrations are still under active development and will require additional production hardening before release.

## Why This Project Exists

Content creators increasingly work across multiple platforms while juggling ideation, production, analytics, scheduling, monetization, branding, and the risk of burnout. Creator Brain explores how AI and conventional software can work together to create a more useful operating layer for that work.

This repository documents the ongoing build, architecture, experiments, and evolution of that system.
