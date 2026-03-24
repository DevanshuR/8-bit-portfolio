import Link from 'next/link';

interface ProjectCardProps {
  title: string;
  subtitle: string;
  slug: string;
}

export default function ProjectCard({ title, subtitle, slug }: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`}>
      <div className="bg-[#0a0f14] rounded-lg overflow-hidden border border-gray-800 shadow-2xl w-full hover:border-gray-500 transition-colors duration-300 cursor-pointer group">
        
        {/* Placeholder for the future 8-bit asset */}
        <div className="w-full h-[300px] bg-[#05080c] flex items-center justify-center border-b border-gray-800">
          <span className="text-gray-700 font-mono text-sm group-hover:text-gray-500 transition-colors">
            [ 8-BIT ASSET HERE ]
          </span>
        </div>

        {/* The Typography */}
        <div className="p-6">
          <h2 className="text-white text-2xl font-sans tracking-tight mb-2">
            {title}
          </h2>
          <p className="text-gray-400 text-sm font-sans tracking-wide">
            {subtitle}
          </p>
        </div>

      </div>
    </Link>
  );
}