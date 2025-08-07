# FTY LAB - Elite Soccer Training Facility

A modern, responsive website for FTY LAB soccer training facility in Watsonville, CA, built with Next.js and featuring advanced video effects and animations.

## ✨ Key Features

### 🎬 Cinematic Video Integration
- **Desktop**: Two-column layout with dramatically zoomed video (180% scale), sophisticated multi-layer fade effects, and a 4:5 cropped frame
- **Mobile**: 4:5 cropped video at the top; content follows below for better readability
- **Video Processing**: 4:5 aspect-ratio crop via container aspect-ratio + object-cover for consistent framing

### 📱 Advanced Mobile Experience
- **Scroll Overlay Effect**: Text content smoothly overlays the playing video as users scroll
- **Fullscreen Video Background**: Immersive experience with video playing behind content
- **Progressive Gradients**: Smooth transitions from video to text areas
- **Responsive Design**: Perfect adaptation across all device sizes

### 🎨 Visual Effects
- **Multi-layer Fade System**: Top/bottom fades, edge blending, and radial vignette effects
- **Smooth Animations**: CSS-powered slide-up animations with proper timing delays
- **Backdrop Blur**: Subtle blur effects for enhanced text readability over video
- **Brand Integration**: Consistent gold accent color throughout the experience

### 💻 Technical Implementation
- **Responsive Layout System**: Separate mobile and desktop experiences for optimal UX
- **Video Optimization**: Multiple format support (MP4/WebM) with poster fallbacks
- **CSS Animations**: Custom keyframe animations for smooth scroll effects
- **Sticky Positioning**: Advanced positioning for overlay text containers

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation
```bash
# Clone the repository
git clone [repository-url]
cd fty-lab

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🏗️ Project Structure

```
fty-lab/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Main homepage with video effects
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── about/             # About page
│   │   ├── programs/          # Programs page
│   │   └── contact/           # Contact page
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   ├── Navigation.tsx     # Site navigation
│   │   └── Footer.tsx         # Site footer
│   └── lib/
│       └── utils.ts           # Utility functions
├── public/
│   ├── hero-video.mp4         # Main hero video
│   ├── hero-video.webm        # WebM video format
│   └── video-poster.jpg       # Video poster image
└── README.md
```

## 🎥 Video Implementation Details

### Desktop Experience
- **Layout**: Two-column grid (text left, video right)
- **Aspect Ratio**: 4:5 crop enforced by container aspect-ratio + object-cover
- **Video Scale**: 180% zoom for dramatic close-up effect
- **Fade Effects**: 
  - Top/bottom fade for seamless blending
  - Left edge fade for text column integration
  - Radial vignette for cinematic depth
- **Positioning**: Absolute positioning with overflow hidden

### Mobile Experience  
- **Video**: 4:5 cropped video at the top using container aspect-ratio + object-cover
- **Layout**: Text content sits below the video for clarity and accessibility
- **Animation**: Subtle fade-in animations for content reveal
- **Gradients**: Optional, minimal gradients retained for cohesion

## 🎨 Design Features

### Color Scheme
- **Primary**: Brand black backgrounds
- **Accent**: Brand gold (#[color-code]) for CTAs and highlights
- **Text**: White primary, gray-300 secondary

### Typography
- **Headlines**: Bold, large-scale typography (up to 7xl on desktop)
- **Responsive**: Fluid typography scaling across device sizes
- **Hierarchy**: Clear visual hierarchy with proper spacing

### Interactive Elements
- **Hover Effects**: Scale transforms on buttons and stats
- **Smooth Transitions**: CSS transitions for professional feel
- **Loading States**: Fade-in animations for content reveal

## 📱 Responsive Breakpoints

- **Mobile**: `< 1024px` - Stacked layout with scroll overlay
- **Desktop**: `≥ 1024px` - Two-column grid with side-by-side content
- **Tablet**: Intermediate scaling and spacing adjustments

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **Typography**: Geist font family
- **Video**: HTML5 video with multiple format support
- **Animations**: CSS keyframes and Tailwind transforms

## 🚀 Deployment

The site is optimized for deployment on Vercel:

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel deploy
```

## 📄 License

This project is proprietary software for FTY LAB soccer training facility.

---

Built with ❤️ for elite soccer training in Watsonville, CA
