# Design Guidelines: Электроправо (ElectroLaw)

## Design Approach: Professional Design System

**Selected Approach**: Hybrid system drawing from Material Design's structure and Apple HIG's minimalism, tailored for legal professionals requiring clarity, trust, and efficiency.

**Justification**: Legal tech demands professional credibility, information clarity, and consistent reliability. The interface must convey expertise while remaining approachable for students.

**Key Principles**:
- Authoritative yet accessible
- Information hierarchy optimized for legal text
- Trust-building through refined aesthetics
- Efficient workflows for professional use

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**:
- Background Base: 222 15% 8%
- Surface Elevated: 222 12% 12%
- Surface Higher: 222 10% 16%
- Primary Brand: 215 85% 55% (Professional blue - authority, trust)
- Primary Hover: 215 85% 60%
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%
- Border Subtle: 220 10% 22%
- Success (for positive responses): 142 70% 50%
- Warning: 35 85% 55%

**Light Mode**:
- Background Base: 0 0% 98%
- Surface: 0 0% 100%
- Primary Brand: 215 85% 45%
- Text Primary: 222 20% 12%
- Text Secondary: 222 10% 45%
- Border: 220 15% 85%

### B. Typography

**Font Families**:
- Primary: 'Inter' (via Google Fonts) - professional, highly legible
- Code/Legal Text: 'JetBrains Mono' - for code snippets or legal citations

**Hierarchy**:
- H1 (App Title): text-4xl font-bold tracking-tight
- H2 (Section Headers): text-2xl font-semibold
- Body (Responses): text-base leading-relaxed
- Small (Metadata): text-sm text-secondary
- Input Text: text-lg

### C. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-6 to p-8
- Section gaps: gap-6 to gap-8
- Container max-width: max-w-5xl
- Consistent vertical rhythm: space-y-6 for stacked elements

### D. Component Library

**Primary Interface Components**:

1. **Main Input Area**:
   - Large textarea with rounded-2xl borders
   - Minimum height h-32, expandable
   - Prominent focus state with primary color ring
   - Character count indicator (subtle, bottom-right)
   - Integrated mode selector as dropdown/pills inside input container

2. **Mode Selector**:
   - Segmented control or dropdown positioned above input
   - Visual distinction for active mode
   - Icons + text labels for each legal mode
   - Smooth transition between modes

3. **Response Display**:
   - Card-based layout with subtle elevation
   - Syntax highlighting for code/citations
   - Copy-to-clipboard functionality
   - Expandable/collapsible sections for long responses

4. **Navigation**:
   - Top bar with app branding "Электроправо"
   - Theme toggle (dark/light)
   - Settings/profile icon
   - Minimal, professional header design

5. **Buttons**:
   - Primary: Solid blue with white text
   - Secondary: Outline style with border
   - Icon buttons: Ghost style for actions
   - Submit button: Prominent, right-aligned with input

**Data Display**:
- History sidebar (optional toggle): List of recent queries
- Response cards: White/dark surface with subtle shadows
- Status indicators: Loading states, error messages

**Overlays**:
- Settings modal: Centered, max-w-2xl
- Mode description tooltips: Floating on hover
- Confirmation dialogs: Minimal, focused

### E. Animation Strategy

**Minimal, purposeful animations only**:
- Input focus: Smooth ring transition (200ms)
- Mode switch: Subtle fade (150ms)
- Response appearance: Fade-in from top (300ms)
- Loading state: Subtle pulse on submit button

## Page Structure

**Single-Page Application Layout**:

1. **Header** (sticky, h-16):
   - Logo/title "Электроправо" (left)
   - Theme toggle (right)
   - Subtle bottom border

2. **Main Content** (centered, max-w-5xl):
   - Hero/Title section: Brief tagline "AI-помощник для юристов и студентов" 
   - Mode selector bar (horizontal pills/tabs)
   - Input area (prominent, centered)
   - Submit button (integrated or below input)
   - Response area (appears below when generated)

3. **Footer** (minimal):
   - Powered by OpenAI notice
   - Privacy/terms links (if needed)

## Images

**No hero images required** - This is a utility-focused application where functionality takes precedence. The professional color scheme and typography create visual impact without imagery.

**Icon Usage**: Use Heroicons (via CDN) for:
- Mode indicators (scale, document-text, chat, sparkles)
- Action buttons (clipboard, settings, moon/sun for theme)
- Status indicators (check, exclamation, arrow-path for loading)

## Accessibility & Quality

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Form inputs must have visible labels/placeholders
- Keyboard navigation for all interactive elements
- Focus indicators clearly visible in both themes
- Responsive breakpoints: mobile (base), tablet (md:), desktop (lg:)
- Russian language support throughout UI

## Professional Polish

- Glass-morphism effects: Subtle backdrop-blur on elevated surfaces
- Micro-interactions: Button press states, hover elevations
- Empty states: Helpful prompts when no response generated
- Error handling: Clear, professional error messages
- Loading states: Elegant skeleton screens or pulse effects

This design creates a **premium, professional legal AI assistant** that balances authority with approachability, optimized for both law students and practicing attorneys.