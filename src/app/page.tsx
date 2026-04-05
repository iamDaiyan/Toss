"use client";

import React, { useState, useMemo, useEffect } from "react";

interface Option {
  id: string;
  title: string;
  weight: number;
  color: string;
}

const COLORS = [
  "#6a1cf6", // primary
  "#00647b", // secondary
  "#b60051", // tertiary
  "#ac8eff", // primary-fixed
  "#37d4ff", // secondary-fixed-dim
  "#ff8fa9", // tertiary-container
];

export default function TossPage() {
  const [options, setOptions] = useState<Option[]>([
    { id: "1", title: "Study Quantum Physics", weight: 8, color: COLORS[0] },
    { id: "2", title: "Binge Watch Sci-Fi", weight: 4, color: COLORS[1] },
  ]);

  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [showActivityLog, setShowActivityLog] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [isDark]);

  const totalWeight = useMemo(() => options.reduce((sum, opt) => sum + opt.weight, 0), [options]);

  const gradient = useMemo(() => {
    if (totalWeight === 0) return "conic-gradient(var(--color-surface) 0% 100%)";
    let currentPercent = 0;
    const stops = options.map((opt) => {
      const p = (opt.weight / totalWeight) * 100;
      const stop = `${opt.color} ${currentPercent}% ${currentPercent + p}%`;
      currentPercent += p;
      return stop;
    });
    return `conic-gradient(${stops.join(", ")})`;
  }, [options, totalWeight]);

  const updateOption = (id: string, updates: Partial<Option>) => {
    setOptions((prev) => prev.map((o) => (o.id === id ? { ...o, ...updates } : o)));
  };

  const removeOption = (id: string) => {
    setOptions((prev) => prev.filter((o) => o.id !== id));
  };

  const addOption = () => {
    const newId = Math.random().toString(36).slice(2, 9);
    const newColor = COLORS[options.length % COLORS.length];
    setOptions((prev) => [...prev, { id: newId, title: "New Decision Item", weight: 5, color: newColor }]);
  };

  const spin = () => {
    if (isSpinning || totalWeight === 0) return;

    setIsSpinning(true);
    setResult("Spinning...");

    const randomNum = Math.random() * totalWeight;
    let currentWeight = 0;
    let winnerIndex = 0;
    
    for (let i = 0; i < options.length; i++) {
      currentWeight += options[i].weight;
      if (randomNum <= currentWeight) {
        winnerIndex = i;
        break;
      }
    }

    const winningOption = options[winnerIndex];
    let weightBefore = 0;
    for (let i = 0; i < winnerIndex; i++) {
      weightBefore += options[i].weight;
    }

    const startAngle = (weightBefore / totalWeight) * 360;
    const sliceAngle = (winningOption.weight / totalWeight) * 360;
    const targetAngle = 360 - (startAngle + sliceAngle / 2);
    
    const extraSpins = 360 * 5;
    const currentRotMod = rotation % 360;
    const neededRotation = (targetAngle - currentRotMod + 360) % 360;
    const nextRotation = rotation + extraSpins + neededRotation;

    setRotation(nextRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setResult(winningOption.title);
      setHistory((prev) => [winningOption.title, ...prev]);
    }, 4000);
  };

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
        .then(() => alert("Page URL copied to clipboard! Share it with your friends."))
        .catch(() => alert("Failed to copy URL."));
    }
  };

  return (
    <>
      <nav className="bg-surface/70 backdrop-blur-xl docked w-full top-0 z-50 sticky shadow-[0_12px_40px_rgba(0,0,0,0.06)] border-b border-outline-variant/20 transition-colors duration-500">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-xl mx-auto">
          <div className="flex items-center gap-8">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}
              className="text-3xl font-black text-primary tracking-tighter hover:text-primary-container transition-colors"
            >
              Toss
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsDark(prev => !prev)}
              className="w-14 h-7 xl:w-16 xl:h-8 rounded-full bg-surface-container-high border border-outline-variant relative flex items-center px-1 transition-all hover:bg-surface-container-highest group cursor-pointer"
            >
              <div className={`w-5 h-5 xl:w-6 xl:h-6 rounded-full shadow-sm transition-all absolute flex items-center justify-center ${isDark ? "left-8 xl:left-9 bg-primary" : "left-1 bg-on-surface"}`}>
                 <span className="material-symbols-outlined text-[10px] xl:text-xs text-surface">
                    {isDark ? "dark_mode" : "light_mode"}
                 </span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start transition-colors duration-500">
        <section className="lg:col-span-5 space-y-8">
          <header className="space-y-3">
            <h1 className="text-5xl font-extrabold tracking-tight text-on-surface leading-tight uppercase transition-colors">
              STOP Being <span className="text-primary italic">Indecisive</span>
            </h1>
            <p className="text-on-surface-variant font-medium text-lg max-w-md transition-colors">
              Input your choices, adjust the frequency, and let momentum decide your next move.
            </p>
          </header>
          
          <div className="space-y-4">
            {options.map((opt, i) => (
              <div key={opt.id} className="glass-card p-6 rounded-xl border border-outline-variant/10 shadow-[0_12px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500">
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase text-white shadow-sm" 
                      style={{ backgroundColor: opt.color }}
                    >
                      Option {String(i + 1).padStart(2, '0')}
                    </span>
                    <button onClick={() => removeOption(opt.id)} className="text-outline hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                  <input 
                    className="w-full bg-surface-container-low border border-transparent rounded-xl py-4 px-6 text-xl font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-surface-container-highest transition-all" 
                    type="text" 
                    value={opt.title} 
                    onChange={(e) => updateOption(opt.id, { title: e.target.value })}
                  />
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-bold text-on-surface-variant">
                      <span>Weight / Frequency</span>
                      <span style={{ color: opt.color }}>{opt.weight}</span>
                    </div>
                    <input 
                      className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer" 
                      max="10" min="1" type="range" 
                      value={opt.weight} 
                      style={{ accentColor: opt.color }}
                      onChange={(e) => updateOption(opt.id, { weight: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            ))}

            <button onClick={addOption} className="w-full py-6 rounded-xl bg-surface-container-lowest border-2 border-dashed border-outline-variant text-primary font-bold flex items-center justify-center gap-3 hover:bg-surface-container-low hover:border-primary transition-all duration-300 shadow-sm">
              <span className="material-symbols-outlined">add_circle</span>
              Add Another Decision Item
            </button>
          </div>
        </section>

        <section className="lg:col-span-7 flex flex-col items-center justify-center space-y-12 lg:sticky lg:top-32">
          <div className="w-full max-w-md bg-tertiary-container/30 border border-tertiary/20 p-6 rounded-xl flex flex-col items-center text-center space-y-2 opacity-100 transition-all duration-500 scale-100 min-h-[140px] justify-center shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]">
            {result ? (
              <>
                <span className="text-tertiary font-bold text-sm tracking-[0.2em] uppercase">The Verdict is in</span>
                <div className="text-3xl font-black text-on-tertiary-container tracking-tight animate-pulse">{result}</div>
              </>
            ) : (
              <>
                <span className="text-tertiary font-bold text-sm tracking-[0.2em] uppercase">Pending spin</span>
                <div className="text-3xl font-black text-on-tertiary-container tracking-tight text-opacity-50">Ready to Toss?</div>
              </>
            )}
          </div>
          
          <div className="relative group">
            <div className="pointer"></div>
            <div 
              className="spin-wheel-container flex items-center justify-center border-surface-container-lowest"
              style={{ background: gradient, transform: `rotate(${rotation}deg)` }}
            >
              <div className="absolute inset-0 rounded-full opacity-20 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(255,255,255,0.4)_100%)]"></div>
              <div className="z-10 bg-surface-container-lowest p-4 rounded-full shadow-xl" style={{ transform: `rotate(${-rotation}deg)`, transition: "transform 4s cubic-bezier(0.15, 0, 0.15, 1)" }}>
                <span className="material-symbols-outlined text-primary text-4xl" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
              </div>
            </div>
            <div className="absolute -z-10 -top-10 -left-10 w-40 h-40 bg-secondary-container/30 rounded-full blur-3xl transition-colors"></div>
            <div className="absolute -z-10 -bottom-10 -right-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl transition-colors"></div>
          </div>

          <div className="flex flex-col items-center gap-6">
            <button 
              onClick={spin}
              disabled={isSpinning || totalWeight === 0}
              className={`px-16 py-6 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full text-2xl font-black shadow-[0_12px_40px_rgba(0,0,0,0.2)] transition-all duration-500 flex items-center gap-4 group ${isSpinning ? "opacity-50 cursor-not-allowed" : "hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95"}`}
            >
              {isSpinning ? 'SPINNING...' : 'SPIN THE CHOICE'}
              <span className={`material-symbols-outlined ${isSpinning ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'}`} data-icon="refresh">refresh</span>
            </button>
            <p className="text-sm font-semibold text-outline tracking-wider flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">info</span>
              RESULTS ARE WEIGHTED BY FREQUENCY
            </p>
          </div>
        </section>
      </main>

      <section className="max-w-7xl mx-auto px-6 py-24 transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button onClick={handleShare} className="bg-secondary-container p-8 rounded-xl flex flex-col items-center text-center justify-center space-y-6 hover:bg-secondary-container/80 transition-all duration-300 transform active:scale-95 shadow-sm border border-secondary/10">
            <div className="w-16 h-16 bg-surface-container-lowest/50 rounded-full flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-secondary text-3xl" data-icon="share">share</span>
            </div>
            <div>
              <h4 className="text-xl font-bold text-on-secondary-container text-center">Share the Choice</h4>
              <p className="text-on-secondary-container/70 text-sm mt-2 text-center">Send your custom wheel to friends for group decisions.</p>
            </div>
          </button>
          
          <button onClick={() => setShowActivityLog(true)} className="bg-tertiary-container p-8 rounded-xl flex flex-col items-center text-center justify-center space-y-6 hover:bg-tertiary-container/80 transition-all duration-300 transform active:scale-95 shadow-sm border border-tertiary/10">
            <div className="w-16 h-16 bg-surface-container-lowest/50 rounded-full flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-tertiary text-3xl" data-icon="history">history</span>
            </div>
            <div>
              <h4 className="text-xl font-bold text-on-tertiary-container text-center">Activity Log</h4>
              <p className="text-on-tertiary-container/70 text-sm mt-2 text-center">Track what you&apos;ve tossed to see your decision patterns.</p>
            </div>
          </button>
        </div>
      </section>

      <footer className="bg-surface-container-low w-full py-6 transition-colors duration-500">
        <div className="flex flex-col items-center justify-center px-8 border-t border-outline-variant/15 pt-6 max-w-screen-xl mx-auto w-full gap-2">
          <span className="text-xl font-bold text-on-surface opacity-90">Toss</span>
          <p className="text-sm tracking-normal text-on-surface-variant/70">© 2026 Toss</p>
        </div>
      </footer>

      {/* Activity Log Modal */}
      {showActivityLog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-surface-container-lowest border border-outline-variant/30 shadow-2xl rounded-3xl w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container">
              <h3 className="text-2xl font-bold text-on-surface flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">history</span> 
                Activity Log
              </h3>
              <button onClick={() => setShowActivityLog(false)} className="w-10 h-10 rounded-full bg-surface-container-high hover:bg-error-container flex items-center justify-center text-on-surface-variant hover:text-on-error-container transition-colors group">
                <span className="material-symbols-outlined text-sm group-hover:rotate-90 transition-transform">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto bg-surface flex-1">
              {history.length === 0 ? (
                <div className="text-center py-16 text-on-surface-variant/50 flex flex-col items-center gap-4">
                   <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-4xl opacity-50">hourglass_empty</span>
                   </div>
                   <p className="text-lg font-medium">No activity yet</p>
                   <p className="text-sm">Spin the wheel to make your first cosmic decision!</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {history.map((item, index) => (
                    <li key={index} className="px-5 py-4 bg-surface-container-low rounded-2xl flex items-center gap-4 border border-outline-variant/10 hover:border-primary/50 hover:bg-surface-container transition-all shadow-sm group">
                      <span className="w-10 h-10 rounded-full bg-primary/10 text-primary text-sm font-black flex items-center justify-center group-hover:bg-primary group-hover:text-surface-container-lowest transition-colors">
                        {history.length - index}
                      </span>
                      <span className="text-on-surface font-bold text-lg group-hover:text-primary transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
