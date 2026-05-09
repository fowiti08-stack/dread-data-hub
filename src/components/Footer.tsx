import { Skull, Github, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Skull className="w-8 h-8 text-red-600" />
              <span className="text-2xl font-black tracking-tighter text-white">
                HORROR<span className="text-red-600">VAULT</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The ultimate sanctuary for horror enthusiasts. Download, rate, and discuss the latest screams in one place.
            </p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 text-slate-500 hover:text-red-600 cursor-pointer transition-colors" />
              <Youtube className="w-5 h-5 text-slate-500 hover:text-red-600 cursor-pointer transition-colors" />
              <Github className="w-5 h-5 text-slate-500 hover:text-red-600 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">EXPLORE</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-red-600 transition-colors">New Releases</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Top Rated</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Coming Soon</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Horror News</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">COMMUNITY</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-red-600 transition-colors">Discord Server</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Reviewers Club</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Fan Art</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Contests</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">NEWSLETTER</h4>
            <p className="text-sm text-slate-400 mb-4">Get the latest hauntings in your inbox.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="email@shiver.com"
                className="bg-zinc-900 border border-zinc-800 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-red-600 w-full"
              />
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-r-lg transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p>© 2025 HORRORVAULT ENTERTAINMENT. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}