import { motion } from 'framer-motion';
import { Play, Info, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/c469c454-749f-4e06-aaea-ba92a7ab59ba/hero-bg-36713263-1778307751221.webp"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-widest uppercase">
              Featured Release
            </span>
            <div className="flex items-center gap-1 text-yellow-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold text-slate-200">8.9 MovieBox</span>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter mb-6">
            THE <span className="text-red-600">WHISPERING</span><br />SHADOWS
          </h1>

          <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
            A family discovers their new home holds a dark secret that has been waiting for decades. Some things are better left unheard.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 shadow-xl shadow-red-900/30">
              <Play className="w-5 h-5 fill-current" />
              WATCH TRAILER
            </button>
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold transition-all border border-white/10">
              <Info className="w-5 h-5" />
              VIEW DETAILS
            </button>
          </div>
        </motion.div>
      </div>

      {/* Horror Decorative Elements */}
      <div className="absolute bottom-10 right-10 hidden lg:block opacity-30">
        <div className="text-[12rem] font-black text-red-900/20 leading-none select-none">
          DEATH
        </div>
      </div>
    </section>
  );
}