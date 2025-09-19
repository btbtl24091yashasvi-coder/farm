# Design Guidelines: AgriTech Farmer Assistance Platform

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern agricultural and productivity platforms like FarmLogs, Climate FieldView, and Notion for clean, functional interfaces that prioritize usability for rural users.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Deep Forest Green: 142 45% 25% (navigation, headers)
- Fresh Leaf Green: 120 40% 45% (primary actions, success states)
- Earth Brown: 25 35% 35% (secondary elements)

**Supporting Colors:**
- Warm Cream: 45 25% 92% (light backgrounds)
- Sky Blue: 200 60% 70% (weather alerts, information)
- Warning Orange: 35 85% 60% (alerts, burning warnings)
- Token Gold: 48 75% 55% (reward system, earnings)

### B. Typography
**Font Families:**
- Primary: Noto Sans (excellent Indian language support)
- Secondary: Inter (clean, readable for data)

**Hierarchy:**
- Headers: 24px-32px, medium weight
- Body text: 16px-18px for accessibility
- UI elements: 14px-16px
- Captions: 12px-14px

### C. Layout System
**Tailwind Spacing Units:** Consistent use of 2, 4, 8, and 16 units
- Micro spacing: p-2, m-2
- Standard spacing: p-4, m-4, gap-4
- Section spacing: p-8, m-8
- Large spacing: p-16 for major sections

### D. Component Library

**Navigation:**
- Fixed header with language selector (top-left)
- Multilingual AI chatbot button (top-right)
- Bottom tab navigation for mobile with icons

**Core Components:**
- Image upload cards with drag-and-drop styling
- Market price cards with real-time indicators
- Weather alert banners with location icons
- Token balance display with gold accent
- Progress cards for sample tracking
- Feedback forms with star ratings

**Forms:**
- Large, touch-friendly inputs (48px min height)
- Language-specific text rendering
- Voice input buttons for accessibility
- Location permission requests with clear benefits

### E. Key Features Layout

**Language Selection Screen:**
- Grid of language cards with native script
- Location permission request with map preview
- Clean, welcoming illustration

**Main Dashboard:**
- Weather widget (top section)
- Quick actions grid (straw analysis, market prices)
- Token balance prominently displayed
- Recent activity feed

**AI Chatbot:**
- Floating circular button (green with chat icon)
- Expandable overlay with voice waveform
- Multilingual text and voice input/output

**Image Analysis Interface:**
- Large upload area with camera/gallery options
- Real-time analysis feedback
- Split comparison: "Burn vs Sell" with visual impact

## Images Section

**Hero Image:** No large hero image - prioritize functional dashboard approach

**Supporting Images:**
- Language selection: Illustrated farmers from different Indian regions
- Dashboard: Small crop/weather icons throughout interface
- Straw analysis: Before/after soil fertility comparison graphics
- Sample tracking: Simple iconographic representations of transparency flow
- Success states: Celebratory farmer illustrations with token earnings

**Image Placement:**
- Language cards: Small cultural illustrations
- Feature cards: Relevant agricultural icons
- Analysis results: Comparison graphics showing soil impact
- Reward notifications: Token and achievement graphics

## Accessibility & Localization
- High contrast ratios for rural outdoor usage
- Large touch targets (minimum 44px)
- Consistent dark mode with earth-toned backgrounds
- Right-to-left text support where needed
- Voice navigation support in multiple Indian languages
- Offline-first design with clear connectivity indicators

## Mobile-First Approach
Design prioritizes mobile experience with progressive enhancement for tablets and desktop, considering that most farmers will access via smartphones.