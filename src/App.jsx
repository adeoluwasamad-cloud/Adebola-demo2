import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function OxygenThemeLandingPage() {
  const words = useMemo(() => ["Soft glass.", "Floating motion.", "Pure aesthetic."], []);
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [words]);

  return (
    <div className="min-h-screen bg-black text-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-pink-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-rose-400/10 blur-[120px] rounded-full" />
      </div>

      {/* NAV */}
      <header className="relative z-10 flex justify-between items-center px-8 py-6">
        <div className="text-white font-semibold text-lg">Midweath</div>

        <div className="flex gap-6 bg-white/5 backdrop-blur-2xl px-6 py-2 rounded-full border border-white/10">
          {['Home','Explore','Following','For You'].map((item) => (
            <button key={item} className="text-white/80 hover:text-white transition">
              {item}
            </button>
          ))}
        </div>

        <button className="bg-white/10 text-white px-4 py-2 rounded-full backdrop-blur-xl border border-white/10">
          Search
        </button>
      </header>

      {/* HERO */}
      <section className="relative z-10 px-8 mt-10 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            key={activeWord}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl font-bold text-white leading-tight"
          >
            {words[0]}<br />
            {words[1]}<br />
            <motion.span
              animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {words[2]}
            </motion.span>
          </motion.h1>

          <p className="text-zinc-400 mt-6 max-w-md">
            A dark oxygen-style interface with soft glow, glass UI, and smooth motion.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold">
              Start Exploring
            </button>
            <button className="border border-white/20 text-white px-6 py-3 rounded-full">
              Watch Preview
            </button>
          </div>
        </div>

        {/* CARD */}
        <div className="flex justify-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-[350px] h-[350px] rounded-[30px] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-[0_0_60px_rgba(255,120,180,0.15)] flex items-center justify-center"
          >
            <div className="w-[150px] h-[150px] rounded-full bg-black flex items-center justify-center border border-white/10">
              <div className="w-0 h-0 border-y-[15px] border-l-[25px] border-y-transparent border-l-white" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
