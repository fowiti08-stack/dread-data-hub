import { Calendar, Eye, ArrowRight } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: "Upcoming Sequel: 'The Whispering Shadows 2' Confirmed for 2026",
    date: "Oct 24, 2025",
    views: "1.2k",
    tag: "News"
  },
  {
    id: 2,
    title: "Inside the Practical Effects of 'Midnight Ritual'",
    date: "Oct 22, 2025",
    views: "850",
    tag: "Studio"
  },
  {
    id: 3,
    title: "Ranking the Top 10 Cosmic Horror Movies of the Decade",
    date: "Oct 20, 2025",
    views: "2.4k",
    tag: "Ranking"
  }
];

export default function NewsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {newsItems.map((item) => (
        <div 
          key={item.id}
          className="group relative bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800 hover:bg-zinc-900/60 transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest bg-red-600/10 text-red-500 px-2 py-1 rounded">
              {item.tag}
            </span>
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <Calendar className="w-3 h-3" />
              {item.date}
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <Eye className="w-3 h-3" />
              {item.views}
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-4 leading-tight group-hover:text-red-500 transition-colors">
            {item.title}
          </h3>
          
          <div className="flex items-center text-red-600 text-sm font-bold gap-1 group-hover:gap-2 transition-all">
            READ FULL STORY <ArrowRight className="w-4 h-4" />
          </div>
          
          <div className="absolute bottom-0 left-0 h-1 bg-red-600 w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"></div>
        </div>
      ))}
    </div>
  );
}