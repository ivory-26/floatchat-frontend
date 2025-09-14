"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { MessageCircle, Globe, BarChart3, Search, ArrowRight, Waves, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const demoButtonRef = useRef<HTMLDivElement>(null);
  const featureCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const headerLogoRef = useRef<HTMLDivElement>(null);
  const headerButtonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure all refs are available before animating
    if (!titleRef.current || !subtitleRef.current || !headerLogoRef.current || !headerButtonsRef.current) {
      return;
    }

    // Set initial state - hide title, subtitle, and demo button completely
    gsap.set([titleRef.current, subtitleRef.current], { opacity: 0, y: 40, scale: 0.95 });
    gsap.set(demoButtonRef.current, { opacity: 0, y: 20 });
    
    // Set initial header state - subtle and light
    gsap.set([headerLogoRef.current, headerButtonsRef.current], { 
      opacity: 0.7, 
      scale: 0.98,
      filter: "blur(0.5px)"
    });

    // Wait for video to load and play, then animate title after 2 seconds
    const titleAnimation = gsap.fromTo(titleRef.current, 
      { opacity: 0, y: 40, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 2,
        ease: "power3.out",
        delay: 2 // Wait 2 seconds for video to establish
      }
    );

    // Subtitle animation - appears after title
    const subtitleAnimation = gsap.fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0,
        duration: 1.5,
        ease: "power2.out",
        delay: 3.2 // Appears after title animation starts
      }
    );

    // Header enhancement animation - happens after title loads
    const headerAnimation = gsap.to([headerLogoRef.current, headerButtonsRef.current], {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: 1.2,
      ease: "power2.out",
      delay: 4, // After title is fully visible
      stagger: 0.1
    });
    
    // Demo button animation - appears after subtitle is fully visible
    const demoButtonAnimation = gsap.fromTo(demoButtonRef.current,
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0,
        duration: 1,
        ease: "power2.out",
        delay: 4.7 // After subtitle is fully visible (3.2 + 1.5)
      }
    );

    // Feature cards animation - refined entrance
    featureCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse"
            },
            delay: index * 0.1
          }
        );
      }
    });

    // Cleanup function
    return () => {
      titleAnimation.kill();
      subtitleAnimation.kill();
      headerAnimation.kill();
      demoButtonAnimation.kill();
    };
  }, []);

  const features = [
    {
      title: "Conversational Intelligence",
      description: "Transform complex oceanographic queries into natural conversations with precision-engineered AI responses.",
      icon: MessageCircle,
      alignment: "left"
    },
    {
      title: "Interactive Visualization", 
      description: "Explore ARGO float data through intuitive 3D mapping and sophisticated geospatial analysis.",
      icon: Globe,
      alignment: "right"
    },
    {
      title: "Rich Analytics",
      description: "Convert multidimensional oceanographic datasets into elegant, actionable insights.",
      icon: BarChart3,
      alignment: "left"
    },
    {
      title: "Effortless Discovery",
      description: "Discover ocean patterns through simple queries - no technical expertise required.",
      icon: Search,
      alignment: "right"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Header - Ultra minimal and clean */}
      <header className="relative z-20 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          {/* Logo - Refined and premium */}
          <div ref={headerLogoRef} className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-600 rounded-xl flex items-center justify-center shadow-sm">
              <Waves className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <span className="text-slate-900 font-semibold text-xl tracking-tight">FloatChat</span>
          </div>
          
          {/* Auth Buttons - Minimal and elegant */}
          <div ref={headerButtonsRef} className="flex items-center space-x-3">
            <button className="px-6 py-2.5 text-slate-600 hover:text-slate-900 transition-colors duration-200 font-medium">
              Sign In
            </button>
            <button className="px-6 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all duration-200 font-medium shadow-sm">
              Get Started
            </button>
          </div>
        </div>
        
        {/* Thin horizontal bar with blur effect */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-200/40 to-transparent backdrop-blur-sm"></div>
      </header>

      {/* Hero Section - Sophisticated and spacious */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Subtle Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.8)' }}
          >
            <source src="/ocean-waves.mp4" type="video/mp4" />
          </video>
          {/* Elegant overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/60"></div>
        </div>

        {/* Content - Centered and breathing room */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-8">
          <h1 
            ref={titleRef}
            className="text-5xl md:text-7xl lg:text-8xl font-light mb-8 text-slate-900 tracking-tight opacity-0"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            FloatChat
          </h1>
          <p 
            ref={subtitleRef}
            className="text-xl md:text-2xl text-slate-600 font-medium tracking-wide leading-relaxed max-w-2xl mx-auto opacity-0"
          >
            Elevate ocean data exploration through intelligent&nbsp;conversation
          </p>
          <div ref={demoButtonRef} className="mt-10 flex justify-center opacity-0">
            <Link 
              href="/demo"
              className="inline-flex items-center px-7 py-3 bg-white/50 backdrop-blur-md text-slate-900 rounded-lg hover:bg-white/70 transition-all duration-200 font-medium shadow-sm group"
            >
              <Play className="mr-2 w-5 h-5 text-slate-700" />
              Watch Demo
            </Link>
          </div>
        </div>

        {/* Seamless transition gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-white/80 to-white z-5"></div>
      </section>

      {/* Values Section - Clean and sophisticated with subtle color */}
      <section className="relative py-24 bg-gradient-to-b from-white via-slate-50/30 to-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-medium text-slate-900 tracking-tight">Precision</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Scientifically verified oceanographic insights delivered with uncompromising&nbsp;accuracy.
              </p>
            </div>
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-medium text-slate-900 tracking-tight">Efficiency</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Streamlined workflows transforming complex marine data into instant&nbsp;intelligence.
              </p>
            </div>
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-medium text-slate-900 tracking-tight">Accessibility</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Democratizing ocean research through intuitive, barrier-free data&nbsp;exploration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards - Premium layout with perfect spacing */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="space-y-32">
            {features.map((feature, index) => (
              <div
                key={index}
                ref={(el) => {
                  featureCardsRef.current[index] = el;
                }}
                className={`flex flex-col ${feature.alignment === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 lg:gap-24`}
              >
                {/* Content */}
                <div className="flex-1 space-y-8 max-w-xl">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-slate-700" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-light text-slate-900 leading-tight tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <Link 
                    href="/chatbot"
                    className="inline-flex items-center text-slate-900 hover:text-slate-700 transition-colors duration-200 group"
                  >
                    <span className="font-medium">Explore this feature</span>
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
                  </Link>
                </div>
                
                {/* Visual Element - Minimal and elegant */}
                <div className="flex-1 flex justify-center">
                  <div className="w-80 h-80 bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl flex items-center justify-center shadow-lg transform hover:scale-[1.02] transition-transform duration-300">
                    <feature.icon className="w-24 h-24 text-slate-400" strokeWidth={1} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Elegant and inviting */}
      <section className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-light text-slate-900 mb-8 tracking-tight">
            Ready to explore?
          </h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto">
            Join researchers worldwide in discovering ocean insights through intelligent&nbsp;conversation.
          </p>
          <Link 
            href="/chatbot"
            className="inline-flex items-center px-8 py-4 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all duration-200 font-medium shadow-sm group"
          >
            Start exploring
            <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
