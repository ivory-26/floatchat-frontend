# FloatChat - AI-Powered Ocean Data Discovery

A modern, aquatic-themed frontend prototype for conversational AI interface that enables intuitive exploration of ARGO oceanographic data.

## 🌊 Features

- **Modern Aquatic Design**: Immersive ocean-themed UI with fluid animations
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **GSAP Animations**: Smooth, marine-inspired animations and transitions
- **Component Architecture**: Modular React components for scalability

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP (GreenSock Animation Platform)
- **UI Components**: Custom React components

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page (Hero Section)
│   ├── chatbot/           # Chatbot interface page
│   └── globals.css        # Global styles and animations
├── components/            # React components
│   ├── HeroSection.tsx    # Main landing page component
│   ├── ChatbotUI.tsx      # Chat interface component
│   ├── CesiumMap.tsx      # 3D map component
│   └── Common/            # Reusable UI components
├── utils/                 # Utility functions
└── config/                # App configuration
```

## 🎨 Design Features

### Hero Section
- **Header**: Logo, navigation, and auth buttons with aquatic gradient
- **Main Video**: Full-width ocean waves background with overlay
- **Title Animation**: Fluid "FloatChat" title with marine-inspired effects
- **Values Band**: Three core values (Accuracy, Efficiency, Freely)
- **Feature Cards**: Alternating layout with smooth scroll animations

### Color Palette
- **Primary**: Ocean blues (#1e40af, #0369a1)
- **Secondary**: Teals (#14b8a6, #0d9488)
- **Accents**: Light blues and aqua tones
- **Gradients**: Multi-layered oceanic gradients

## 🛠️ Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Add Ocean Video**:
   - Download a high-quality ocean waves video
   - Name it `ocean-waves.mp4`
   - Place in `/public` directory
   - See `/public/video-placeholder.md` for details

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## 🎯 Navigation

- **Home (`/`)**: Landing page with hero section
- **Chatbot (`/chatbot`)**: Main chat interface (to be implemented)

## 🌊 Animations

The project uses GSAP for smooth, marine-themed animations:
- Title fade-in with scaling effect
- Subtitle slide-up animation
- Feature cards scroll-triggered animations
- Floating bubble effects
- Wave pattern backgrounds

## 📱 Responsive Design

- Mobile-first approach
- Fluid typography and spacing
- Adaptive layouts for all screen sizes
- Touch-friendly interactions

## 🔧 Future Enhancements

- Backend integration for AI chat functionality
- CesiumJS 3D globe integration
- Real ARGO data visualization
- User authentication system
- Advanced data querying features

## 📄 License

This project is created for educational and prototype purposes.
