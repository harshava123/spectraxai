import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function TopicCard({ to, icon: Icon, title, text }) {
  return (
    <Link
      to={to}
      className="card group relative flex h-full flex-col overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-7"
    >
      <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-spectra-blue/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors group-hover:bg-spectra-blue/20">
          <Icon className="h-6 w-6 text-white" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
      </div>
      <h3 className="relative mt-6 text-xl font-semibold">{title}</h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-white/55">{text}</p>
    </Link>
  );
}
