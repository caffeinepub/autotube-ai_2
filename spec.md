# AutoTube AI

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- Full mobile-first dark-theme AI app for automated YouTube content creation
- YouTube channel connection UI (simulated OAuth flow with stored channel info)
- Niche selector (Motivation, Gaming, AI Tools, Story, Facts, Finance, Tech)
- AI Topic Generator: generate trending topics per niche (stored list)
- AI Script Generator: intro/main/outro sections per topic
- AI Voiceover: display voiceover status/progress simulation
- Video Generator: template selection (Motivational, Shorts, Story, Documentary) + generation progress
- Thumbnail Generator: AI thumbnail creation with text overlay options
- Description & Hashtag Generator: SEO title, description, hashtags
- Auto Upload System: upload to connected channel (simulated)
- Scheduling System: daily/weekly/custom schedule per video
- Dashboard: analytics (uploaded count, views, subscribers, engagement)
- Storage: persist scripts, thumbnails, generated video metadata
- One-Click "Generate & Upload Video" button
- Extra: Shorts generator, viral title generator, multi-language selector, auto subtitles toggle

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend (Motoko):
   - User profile & YouTube channel connection data
   - Niche preferences storage
   - Topic, script, thumbnail, video metadata CRUD
   - Schedule management
   - Analytics counters (views, subscribers, uploads)
   - Storage for previous content (scripts, thumbnails, video records)

2. Frontend:
   - Mobile-first layout (max-width 430px centered)
   - Bottom navigation: Dashboard, Create, Library, Settings
   - Dashboard screen: analytics cards, recent videos, quick actions
   - Create screen: niche picker → topic generator → script editor → video config → generate & upload
   - Library screen: saved scripts, thumbnails, videos
   - Settings screen: channel connection, schedule, preferences
   - Dark AI theme with gradient accents
