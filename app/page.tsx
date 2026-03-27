// src/app/page.tsx
import { projectsData } from '@/data/projects';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="w-full overflow-y-scroll overflow-x-hidden snap-y snap-mandatory bg-[#060a0f] text-gray-300 font-sans">
      
      {/* ===== HERO SECTION ===== */}
      <section className="min-h-screen w-full snap-start flex flex-col pt-16 md:pt-20 px-8 md:px-16 pb-0 relative" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
        
        {/* Top Content Wrapper */}
        <div className="flex-1">
          {/* Visual Placeholder - Upper Right */}
          <div className="absolute top-8 md:top-16 right-8 md:right-16">
            <div className="profile-image-container w-40 h-40 md:w-48 md:h-48">
              <img
                src="/Picture-of-me.png"
                alt="Devanshu Rastogi"
                className="profile-image"
              />
            </div>
          </div>
          
          {/* Hero Content */}
          <div className="max-w-5xl mb-12">
            <div className="mb-16">
              <h1 className="magazine-title text-white mb-6">
                Devanshu<br />Rastogi
              </h1>
              <p className="text-gray-400 text-lg md:text-xl max-w-3xl leading-relaxed" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                Building product experiences that scale from zero to one. Specializing in complex technical challenges, market-defining GTM, and infrastructure at the edge.
              </p>
            </div>

            {/* Tech Labels - Improved Readability */}
            <div className="flex gap-12 flex-wrap mb-20 justify-between">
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
              {projectsData.map((project, index) => (
                <a 
                  key={project.slug}
                  href={`#${project.slug}`}
                  className="group glass-card p-4 transition-all hover:scale-105"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-emerald-500 font-mono text-lg min-w-fit font-bold">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h4 className="text-white text-sm font-semibold group-hover:text-emerald-400 transition-colors">
                        {project.title.split('.')[0]}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                        {project.context.substring(0, 60)}...
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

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
          className="min-h-screen w-full snap-start flex flex-col justify-start py-12 md:py-16 px-8 md:px-16 relative"
          style={project.slug === 'grid-monetization' ? { scrollMarginTop: '-55px' } : {}}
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
                    <div key={index} className="metric-compact">
                      <div className="metric-value">{metric.value}</div>
                      <div className="metric-label">{metric.label}</div>
                    </div>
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
                <h2 className="magazine-title text-white mb-4 leading-tight text-3xl md:text-4xl">
                  {project.title}
                </h2>

                {/* Problem */}
                <div className="mb-6">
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
      <section id="about-me" className="min-h-screen w-full snap-start flex flex-col justify-center py-16 md:py-32 px-8 md:px-16 relative">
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
                  I'm a product leader and engineer passionate about building systems that scale. 
                  With a background in machine learning and full-stack development, I've spent the last 5+ years 
                  architecting products that solve complex problems at the edge of technology and business.
                </p>
                
                <p className="text-gray-300 leading-relaxed text-base" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  My expertise spans product strategy, go-to-market execution, and technical leadership. 
                  I believe the best products emerge from deep technical understanding paired with relentless 
                  focus on user needs and business fundamentals.
                </p>

                <p className="text-gray-300 leading-relaxed text-base" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  Currently pursuing my MBA at University of Washington Foster School of Business, 
                  where I'm diving deeper into strategy, finance, and organizational leadership.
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