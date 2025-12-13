# BloodLink Design Guidelines

## Design Approach
**Reference-Based with Healthcare Focus**: Drawing inspiration from modern healthcare platforms (Zocdoc, Practo) combined with emergency service UX patterns. The design balances medical professionalism with urgent, life-saving accessibility.

## Core Design Elements

### Typography
- **Headings**: Poppins Bold (Google Fonts)
  - H1: text-5xl md:text-6xl, font-bold
  - H2: text-3xl md:text-4xl, font-bold
  - H3: text-2xl md:text-3xl, font-semibold
- **Body**: Inter Regular (Google Fonts)
  - Base: text-base (16px)
  - Small: text-sm
  - Large: text-lg
- **Hierarchy**: Bold headings with generous line-height (1.2 for headings, 1.6 for body)

### Layout System
**Tailwind Spacing Units**: Consistently use 4, 6, 8, 12, 16, 20, 24 for spacing
- Component padding: p-6, p-8
- Section spacing: py-16, py-20, py-24
- Card spacing: p-6 md:p-8
- Grid gaps: gap-6, gap-8

### Color Palette (User-Specified)
- **Primary Red**: #DC2626 (Emergency/Blood indicators, CTAs)
- **Secondary Blue**: #1E40AF (Trust elements, links)
- **Background**: #F8FAFC (Slate-50, main background)
- **Surface**: #FFFFFF (Cards, modals)
- **Text**: #1E293B (Primary text)
- **Success**: #059669 (Available status, confirmations)
- **Warning**: #D97706 (Alerts, urgent indicators)
- **Borders**: #E2E8F0 (Subtle divisions)

## Component Library

### Navigation
- **Desktop**: Horizontal navbar with logo left, nav center, CTA buttons right
- **Mobile**: Hamburger menu (sliding drawer from right)
- Sticky on scroll with subtle shadow
- Height: 72px desktop, 64px mobile

### Hero Section (Home Page)
- **Layout**: Two-column (60/40 split) on desktop, stacked on mobile
- **Left**: Headline "Donate Blood, Save Lives" (Poppins, text-6xl), subtext, dual CTAs (Register + Emergency)
- **Right**: Large hero image of blood donation scene or medical professional with donor
- **Background**: Gradient from white to light red tint (very subtle)
- Animated statistics counter below hero (Total Donors, Lives Saved, Active Requests)

### Blood Group Grid
- **8 circular cards** in 4x2 grid (2x4 on mobile)
- Each card: 120px diameter circles
- Red gradient backgrounds with varying shades (lighter for negative, darker for positive)
- Large blood type text (A+, O-, etc.) in white, centered
- Availability count below icon (e.g., "24 donors available")
- Pulse animation on hover
- Drop shadow: shadow-lg

### Donor Cards (Search Results)
- **Card structure**: White background, rounded-lg, shadow-md, p-6
- **Layout**: 
  - Top: Large blood group icon (80px circle)
  - Middle: Masked Donor ID (BL****), City badge, Distance indicator
  - Bottom: "Last donated: X days ago", Availability badge (green/gray)
  - Action: "Contact" button (reveals phone on click), "Request Blood" button
- Grid: 3 columns desktop, 2 tablet, 1 mobile (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

### Forms (Donor Registration)
- **Field styling**: 
  - Labels: text-sm, font-medium, mb-2
  - Inputs: border-2, rounded-lg, px-4, py-3, focus:border-blue-500
  - Validation errors: text-red-600, text-sm, mt-1
- **Blood group selector**: Interactive icon grid (click to select, active state with blue ring)
- **Range sliders**: Custom styled with red track
- **Submit button**: Large (w-full md:w-auto, px-8, py-4), red background, white text, rounded-lg, disabled state with loading spinner

### Emergency Page
- **Alert banner**: Full-width red gradient background (from red-600 to red-700)
- **Form**: Centered, max-w-2xl, white card with shadow-2xl
- **CTA**: Extra-large button with pulsing animation, "SEND URGENT REQUEST"
- **Timer**: Countdown display showing response time expectations
- Red accent borders throughout

### Admin Dashboard
- **Layout**: Sidebar navigation (240px wide, fixed) + main content area
- **Stats cards**: 4-column grid showing key metrics (Total Donors, Active Requests, Emergency Cases, Recent Registrations)
- **Charts**: Recharts integration
  - Pie chart for blood group distribution
  - Line chart for registration trends over time
- **Tables**: Striped rows, hover states, action buttons (edit/delete)
- **Export buttons**: Top-right corner, icon + text

### Search Filters (Search Page)
- **Sidebar**: 280px wide on desktop, collapsible on mobile
- **Filter sections**: Accordions for Blood Group, City, Availability, Distance
- **Multi-select**: Checkboxes with counts (e.g., "O+ (45)")
- **Radius slider**: Visual indicator with distance markers
- **Apply button**: Sticky at bottom of filters

## Images

### Hero Image (Home Page)
**Description**: Professional photograph of a smiling donor with a medical professional in a clean, modern blood donation center. Warm, welcoming atmosphere with visible blood donation equipment in soft focus background. Image should convey safety, care, and community.
**Placement**: Right side of hero section (40% width), rounded corners

### About Page Images
**Medical Process Steps**: Icon-based illustrations showing 4 steps of blood donation process
**Hospital Partnership Logos**: Row of 6-8 partner hospital logos in grayscale

### Background Patterns
Subtle medical cross pattern in very light gray as page background (opacity: 0.02)

## Animations & Effects
- **Page transitions**: Blood drop loading animation (500ms)
- **Emergency elements**: Continuous pulse animation (2s infinite)
- **Registration success**: Confetti burst animation
- **Statistics counter**: Count-up animation on viewport entry
- **Donor cards**: Lift on hover (translateY(-4px), shadow-xl)
- **Blood group icons**: Scale on hover (scale-105)
- **Buttons**: All use subtle scale-95 on active state

## Responsive Breakpoints
- Mobile: < 768px (base)
- Tablet: 768px - 1024px (md:)
- Desktop: > 1024px (lg:)
- Wide: > 1280px (xl:)

## Accessibility
- Minimum touch target: 44x44px
- ARIA labels on all interactive elements
- Keyboard navigation support (focus rings with blue outline)
- High contrast mode support
- Screen reader friendly donor cards