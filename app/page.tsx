// src/app/page.tsx
'use client';

import { projectsData } from '@/data/projects';
import Link from 'next/link';
import AnimatedMetric from '@/components/AnimatedMetric';
import { useSnapScroll } from '@/hooks/useSnapScroll';

export default function Home() {
  useSnapScroll();
  
  return (
    <main className="w-full h-screen overflow-y-scroll overflow-x-hidden bg-[#060a0f] text-gray-300 font-sans relative scanlines">
      
      {/* Floating Return to Home Button */}
      <button
        onClick={() => {
          const hero = document.querySelector('section');
          hero?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="fixed bottom-8 right-8 z-50 glass-card px-4 py-3 rounded transition-all hover:scale-110 hover:border-emerald-400 hover:border hover:bg-emerald-950/20 group"
        aria-label="Return to home"
      >
        <span className="text-emerald-500 font-mono text-sm font-bold group-hover:text-emerald-300 transition-colors">↑ HOME</span>
      </button>
      
      {/* ===== HERO SECTION ===== */}
      <section className="min-h-screen w-full flex flex-col pt-16 md:pt-20 px-8 md:px-16 pb-0 relative" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
        
        {/* Top Content Wrapper */}
        <div className="flex-1">
          {/* Visual Placeholder - Upper Right */}
          <div className="absolute top-8 md:top-16 right-8 md:right-16 animate-profile-bounce hero-delay-3">
            <div className="profile-image-container w-40 h-40 md:w-48 md:h-48 pixel-glow">
              <img
                src="/Pixelated-Headshot.png"
                alt="Devanshu Rastogi"
                className="profile-image"
              />
            </div>
          </div>
          
          {/* Hero Content */}
          <div className="max-w-5xl mb-12">
            <div className="mb-16 animate-hero-left hero-delay-1">
              <h1 className="magazine-title text-white mb-6">
                Devanshu<br />Rastogi
              </h1>
              <p className="text-gray-400 text-lg md:text-xl max-w-3xl leading-relaxed" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                Building product experiences that scale from zero to one. Specializing in complex technical challenges, market-defining GTM, and infrastructure at the edge.
              </p>
            </div>

            {/* Tech Labels - Improved Readability */}
            <div className="flex gap-12 flex-wrap mb-20 justify-between animate-hero-right hero-delay-2">
              <div>
                <p className="tech-label">LOCATION</p>
                <p className="tech-label-value">Seattle, WA</p>
              </div>
              <div>
                <p className="tech-label">EDUCATION</p>
                <p className="tech-label-value">UW Foster MBA (2027)</p>
              </div>
              <div>
                <p className="tech-label">CURRENT QUEST</p>
                <p className="tech-label-value text-emerald-400">2-Month Summer Internship for 2026</p>
              </div>
            </div>
          </div>

          {/* Index Menu - Redesigned */}
          <div className="mb-20 -mt-10">
            <h3 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-6">
              ✦ Select Your Challenge
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl">
              {/* Item 1 - k-means-strategy */}
              <a 
                key={projectsData[0].slug}
                href={`#${projectsData[0].slug}`}
                className="group glass-card p-4 transition-all hover:scale-105 hover:border hover:border-emerald-400 hover:bg-emerald-950/20"
              >
                <div className="flex items-start gap-3">
                  <div className="text-emerald-500 font-mono text-lg min-w-fit font-bold">01</div>
                  <div>
                    <h4 className="text-white text-sm font-semibold group-hover:text-emerald-400 transition-colors">
                      {projectsData[0].title.split('.')[0]}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      {projectsData[0].context.substring(0, 60)}...
                    </p>
                  </div>
                </div>
              </a>

              {/* Item 3 - neighborhood-charging (top right) */}
              <a 
                key={projectsData[2].slug}
                href={`#${projectsData[2].slug}`}
                className="group glass-card p-4 transition-all hover:scale-105 hover:border hover:border-emerald-400 hover:bg-emerald-950/20"
              >
                <div className="flex items-start gap-3">
                  <div className="text-emerald-500 font-mono text-lg min-w-fit font-bold">03</div>
                  <div>
                    <h4 className="text-white text-sm font-semibold group-hover:text-emerald-400 transition-colors">
                      {projectsData[2].title.split('.')[0]}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      {projectsData[2].context.substring(0, 60)}...
                    </p>
                  </div>
                </div>
              </a>

              {/* Item 5 - About Me (top right far) */}
              <a 
                href="#about-me"
                className="group glass-card p-4 transition-all hover:scale-105 hover:border hover:border-emerald-400 hover:bg-emerald-950/20"
              >
                <div className="flex items-start gap-3">
                  <div className="text-emerald-500 font-mono text-lg min-w-fit font-bold">05</div>
                  <div>
                    <h4 className="text-white text-sm font-semibold group-hover:text-emerald-400 transition-colors">
                      About Me
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      Learn more about my background and journey
                    </p>
                  </div>
                </div>
              </a>

              {/* Item 2 - genai-support-bot (below 1) */}
              <a 
                key={projectsData[1].slug}
                href={`#${projectsData[1].slug}`}
                className="group glass-card p-4 transition-all hover:scale-105 hover:border hover:border-emerald-400 hover:bg-emerald-950/20"
              >
                <div className="flex items-start gap-3">
                  <div className="text-emerald-500 font-mono text-lg min-w-fit font-bold">02</div>
                  <div>
                    <h4 className="text-white text-sm font-semibold group-hover:text-emerald-400 transition-colors">
                      {projectsData[1].title.split('.')[0]}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      {projectsData[1].context.substring(0, 60)}...
                    </p>
                  </div>
                </div>
              </a>

              {/* Item 4 - grid-monetization (below 3) */}
              <a 
                key={projectsData[3].slug}
                href={`#${projectsData[3].slug}`}
                className="group glass-card p-4 transition-all hover:scale-105 hover:border hover:border-emerald-400 hover:bg-emerald-950/20"
              >
                <div className="flex items-start gap-3">
                  <div className="text-emerald-500 font-mono text-lg min-w-fit font-bold">04</div>
                  <div>
                    <h4 className="text-white text-sm font-semibold group-hover:text-emerald-400 transition-colors">
                      {projectsData[3].title.split('.')[0]}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      {projectsData[3].context.substring(0, 60)}...
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - 8-bit Pixelated Arrow */}
        <Link 
          href="/projects/k-means-strategy"
          className="absolute bottom-28 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
          aria-label="Go to K Means Strategy project"
        >
          <div className="w-8 h-8 rounded-full border-2 border-emerald-500 flex items-center justify-center hover:border-emerald-300 transition-colors">
            <svg 
              className="w-4 h-4 text-emerald-500 hover:text-emerald-300 transition-colors" 
              fill="currentColor" 
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </div>
        </Link>

        {/* Static Marquee Banner - Fixed at Bottom */}
        <div className="marquee-static w-screen -mx-8 md:-mx-16 mt-auto -mb-[-50px]">
          <div className="flex gap-8 items-center px-8 md:px-16 py-0 justify-center flex-nowrap">
            <span className="text-emerald-500 font-mono text-base md:text-lg font-bold whitespace-nowrap">PRODUCT STRATEGY</span>
            <span className="text-gray-600 font-mono hidden md:inline">•</span>
            <span className="text-emerald-500 font-mono text-base md:text-lg font-bold whitespace-nowrap">MACHINE LEARNING</span>
            <span className="text-gray-600 font-mono hidden md:inline">•</span>
            <span className="text-emerald-500 font-mono text-base md:text-lg font-bold whitespace-nowrap">GO-TO-MARKET</span>
            <span className="text-gray-600 font-mono hidden md:inline">•</span>
            <span className="text-emerald-500 font-mono text-base md:text-lg font-bold whitespace-nowrap">USER EXPERIENCE</span>
            <span className="text-gray-600 font-mono hidden md:inline">•</span>
            <span className="text-emerald-500 font-mono text-base md:text-lg font-bold whitespace-nowrap">EV INFRASTRUCTURE</span>
          </div>
        </div>
      </section>

      {/* ===== PROJECT SECTIONS ===== */}
      {projectsData.map((project) => (
        <section 
          key={project.slug} 
          id={project.slug}
          className="min-h-screen w-full flex flex-col justify-start py-12 md:py-16 px-8 md:px-16 relative"
          style={project.slug === 'grid-monetization' ? { scrollMarginTop: '-55px' } : project.slug === 'k-means-strategy' ? { scrollMarginTop: '-40px' } : project.slug === 'genai-support-bot' ? { scrollMarginTop: '-40px' } : project.slug === 'neighborhood-charging' ? { scrollMarginTop: '-40px' } : {}}
        >
          <div className="max-w-7xl mx-auto w-full h-full flex flex-col">
            
            {/* Desktop: Side-by-side, Mobile: Stacked */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
              
              {/* LEFT: Visual Asset Container (5 cols on desktop, full on mobile) */}
              <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-start">
                <div className="visual-asset-container h-[450px] md:h-[550px] lg:h-[600px] flex items-center justify-center relative rounded overflow-hidden w-full max-w-sm md:max-w-md lg:max-w-lg">
                  {/* Conditional rendering for visual assets */}
                  {project.slug === 'grid-monetization' ? (
                    <img
                      src="/Grid-Monetization-Asset.gif"
                      alt="Grid Monetization"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: 'center top' }}
                    />
                  ) : project.slug === 'k-means-strategy' ? (
                    <img
                      src="/Product-Strategy.png"
                      alt="Product Strategy"
                      className="w-full h-full object-contain"
                      style={{ objectPosition: 'center center' }}
                    />
                  ) : project.slug === 'genai-support-bot' ? (
                    <img
                      src="/GenAI-Support.png"
                      alt="GenAI Support"
                      className="w-full h-full object-contain"
                      style={{ objectPosition: 'center center' }}
                    />
                  ) : project.slug === 'neighborhood-charging' ? (
                    <img
                      src="/Neighborhood-Charging.png"
                      alt="Neighborhood Charging"
                      className="w-full h-full object-contain"
                      style={{ objectPosition: 'center center', transform: 'scale(1.85)' }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <p className="text-gray-700 font-mono text-sm mb-4">[ VISUAL ASSET ]</p>
                      <p className="text-gray-600 text-xs max-w-xs text-center">
                        Add screenshot or product image here
                      </p>
                    </div>
                  )}
                </div>
                
                {/* Metrics Below Visual - Clean Layout */}
                <div className="mt-[21px] flex flex-wrap gap-3 w-full max-w-sm md:max-w-md lg:max-w-lg">
                  {project.metrics.map((metric, index) => (
                    <AnimatedMetric
                      key={index}
                      value={metric.value}
                      label={metric.label}
                      delay={index * 150}
                    />
                  ))}
                </div>
              </div>

              {/* RIGHT: Narrative Content (7 cols on desktop, full on mobile) */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                
                {/* Tags */}
                <div className={`flex gap-2 mb-4 flex-wrap ${project.slug === 'k-means-strategy' ? '-mt-[161px]' : project.slug === 'genai-support-bot' ? '-mt-[194px]' : project.slug === 'neighborhood-charging' ? '-mt-[141px]' : '-mt-[69px]'}`}>
                  {project.tags.map((tag, index) => (
                    <span key={index} className="glass-card text-xs px-3 py-2 text-gray-400 font-mono uppercase tracking-wider text-center">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h2 className="magazine-title text-white mb-4 leading-tight text-2xl md:text-3xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  {project.title}
                </h2>

                {/* Problem */}
                <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <h3 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">The Challenge</h3>
                  <p className="text-gray-300 leading-relaxed text-sm">
                    {project.context}
                  </p>
                </div>

                {/* Execution - Compact */}
                <div>
                  <h3 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">The Approach</h3>
                  <ul className="space-y-2">
                    {project.executionItems.map((item, index) => (
                      <li key={index} className="flex gap-2">
                        <div className="font-mono text-emerald-500 min-w-fit text-xs font-bold pt-0.5">[{String(index + 1).padStart(2, '0')}]</div>
                        <div className="min-w-0">
                          <h4 className="text-white text-sm font-semibold mb-0.5">{item.title}</h4>
                          <p className="text-gray-400 text-xs leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>
      ))}

      {/* ===== ABOUT SECTION ===== */}
      <section id="about-me" className="min-h-screen w-full flex flex-col justify-center py-16 md:py-32 px-8 md:px-16 relative" style={{ scrollMarginTop: '-95px' }}>
        <div className="max-w-5xl mx-auto w-full">
          
          {/* Section Title */}
          <div className="mb-16">
            <h2 className="magazine-title text-white mb-6">
              About Me
            </h2>
            <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-emerald-500/30"></div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                <p className="text-gray-300 leading-relaxed text-base" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  I'm a product leader and engineer obsessed with building systems that scale from zero to one. 
                  With a background in machine learning and full-stack development, I've spent the last 5+ years 
                  architecting products that solve complex problems at the intersection of technology and business—the kind 
                  that require both technical rigor and relentless discipline.
                </p>
                
                <p className="text-gray-300 leading-relaxed text-base" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  The grit required to build at scale mirrors the discipline I've cultivated as an endurance athlete. 
                  Running a 4:58 marathon and training for an Ironman 70.3 taught me that high-impact outcomes demand 
                  months of deliberate preparation, resilience through setbacks, and the mental toughness to execute 
                  when fatigue sets in. I apply this same stamina to product strategy, go-to-market execution, and 
                  technical leadership—staying focused on the fundamentals while others chase shortcuts.
                </p>

                <p className="text-gray-300 leading-relaxed text-base" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  Currently pursuing my MBA at University of Washington Foster School of Business, 
                  where I'm diving deeper into strategy, finance, and organizational leadership—building the mental models 
                  to lead at scale.
                </p>
              </div>

              {/* Skills/Topics */}
              <div className="mt-12">
                <h3 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-6">Core Competencies</h3>
                <div className="flex flex-wrap gap-3">
                  {['Product Strategy', 'ML/AI Systems', 'Go-to-Market', 'Team Leadership', 'System Design', 'Hardware Integration', 'Infrastructure', 'User Experience'].map((skill) => (
                    <span key={skill} className="glass-card text-xs px-4 py-2 text-gray-400 font-mono uppercase tracking-wider">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Visual Placeholder & Contact */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              
              {/* Visual Placeholder */}
              <div className="-mt-5">
                <div className="w-full h-96 rounded overflow-hidden mb-0">
                  <img 
                    src="/Pixelated-Headshot.png"
                    alt="Devanshu Rastogi"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Contact Links */}
              <div className="glass-card p-6 rounded">
                <h3 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-4">Let's Connect</h3>
                <div className="space-y-3">
                  <a 
                    href="mailto:d3vanshu@uw.edu"
                    className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors group"
                  >
                    <span className="text-emerald-500 font-mono text-sm">→</span>
                    <span className="text-sm group-hover:underline">Email</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/devanshurastogi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors group"
                  >
                    <span className="text-emerald-500 font-mono text-sm">→</span>
                    <span className="text-sm group-hover:underline">LinkedIn</span>
                  </a>
                  <a 
                    href="https://x.com/DevanshuRastogi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors group"
                  >
                    <span className="text-emerald-500 font-mono text-sm">→</span>
                    <span className="text-sm group-hover:underline">Twitter/X</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}