import Link from 'next/link';

interface ProjectCardProps {
  title: string;
  subtitle: string;
  slug: string;
  index?: number;
}

export default function ProjectCard({ title, subtitle, slug, index = 0 }: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`}>
      <div className="bg-[#0a0f14] rounded-lg overflow-hidden border border-gray-800 shadow-2xl w-full hover:border-gray-500 transition-all duration-300 cursor-pointer group hover-lift hover:shadow-emerald-500/20 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
        
        {/* Placeholder for the future 8-bit asset */}
        <div className="w-full h-[300px] bg-[#05080c] flex items-center justify-center border-b border-gray-800 group-hover:bg-[#0a0f14] transition-colors duration-300">
          <span className="text-gray-700 font-mono text-sm group-hover:text-emerald-400 transition-colors duration-300">
            [ 8-BIT ASSET HERE ]
          </span>
        </div>

        {/* The Typography */}
        <div className="p-6 group-hover:translate-y-[-2px] transition-transform duration-300">
          <h2 className="text-white text-2xl font-sans tracking-tight mb-2 group-hover:text-emerald-300 transition-colors duration-300">
            {title}
          </h2>
          <p className="text-gray-400 text-sm font-sans tracking-wide group-hover:text-gray-300 transition-colors duration-300">
            {subtitle}
          </p>
        </div>

      </div>
    </Link>
  );
}