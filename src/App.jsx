import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Constants ──────────────────────────────────────────────────────────────
const PASSCODE = "2807";

// ─── Ambient Effects ─────────────────────────────────────────────────────────

const FilmGrain = () => (
  <svg className="fixed inset-0 w-full h-full pointer-events-none z-[60] opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)"/>
  </svg>
);

const RainGlass = () => (
  <svg className="fixed inset-0 w-full h-full pointer-events-none z-40 opacity-10" xmlns="http://www.w3.org/2000/svg">
    {Array.from({length: 15}).map((_, i) => (
      <motion.line
        key={i}
        x1={`${Math.random() * 100}%`} y1="-10%"
        x2={`${Math.random() * 100 + 0.5}%`} y2="110%"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth={0.5}
        animate={{ y: ["-20%", "120%"], opacity: [0, 0.6, 0] }}
        transition={{ duration: Math.random() * 1.5 + 1.5, repeat: Infinity, delay: Math.random() * 2, ease: "linear" }}
      />
    ))}
  </svg>
);

const Fog = () => (
  <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
    <motion.div 
      className="absolute inset-0"
      animate={{ x: ["-5%", "5%"], y: ["-2%", "2%"] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      style={{
        background: "radial-gradient(circle at 30% 40%, rgba(139,0,0,0.15), transparent 70%), radial-gradient(circle at 70% 60%, rgba(139,0,0,0.1), transparent 70%)",
        filter: "blur(60px)"
      }}
    />
  </div>
);

const Stars = () => (
  <div className="fixed inset-0 pointer-events-none z-0">
    {Array.from({ length: 50 }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute bg-white rounded-full"
        style={{
          width: Math.random() * 2,
          height: Math.random() * 2,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{ opacity: [0.1, 0.6, 0.1] }}
        transition={{ duration: 2 + Math.random() * 3, repeat: Infinity }}
      />
    ))}
  </div>
);

const FloatingWords = () => {
  const words = ["forever","always","home","love"];
  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden opacity-20">
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="absolute text-crimson font-serif italic text-sm md:text-lg select-none"
          style={{ left: `${(i*25+10)%100}%`, top: `${(i*20+15)%100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.4, 0.1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 10 + i, repeat: Infinity, delay: i * 1 }}
        >
          {w}
        </motion.span>
      ))}
    </div>
  );
};

// ─── Sub-Components ──────────────────────────────────────────────────────────

const PasscodeGate = ({ onSuccess }) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code === PASSCODE) onSuccess();
    else { setError(true); setTimeout(() => setError(false), 500); setCode(""); }
  };

  return (
    <motion.div className="fixed inset-0 z-[100] bg-ink flex items-center justify-center px-6" exit={{ opacity: 0 }}>
      <div className="max-w-md w-full text-center space-y-12">
        <h2 className="text-crimson/60 font-mono text-[10px] uppercase tracking-[0.5em]">Restricted Access</h2>
        <form onSubmit={handleSubmit} className="space-y-8">
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`w-full bg-transparent border-b-2 ${error ? 'border-red-600' : 'border-crimson/20'} text-cream text-center text-5xl tracking-[0.8em] py-4 focus:outline-none focus:border-crimson transition-all font-mono placeholder:text-crimson/10`}
            placeholder="••••"
            autoFocus
          />
          <button type="submit" className="w-full py-4 rounded-full border border-crimson/40 text-cream font-mono text-xs tracking-[0.4em] uppercase hover:bg-crimson/10">Authenticate</button>
        </form>
      </div>
    </motion.div>
  );
};

const RotatingText = () => {
  const lines = ["my safest place", "my prettiest boiii", "my happiest feeling", "my forever choice"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex(prev => (prev + 1) % lines.length), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-8 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p 
          key={index}
          className="text-cream/70 font-serif italic text-lg md:text-xl"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {lines[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

// ─── Scene 1: Cinematic Intro ────────────────────────────────────────────────

const IntroPage = ({ onComplete }) => {
  const [showHeartMsg, setShowHeartMsg] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center text-center px-6 relative overflow-hidden bg-ink">
      <AnimatePresence>
        {!showHeartMsg ? (
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 1.2 }}>
            <motion.h1 className="text-5xl md:text-8xl text-cream font-serif mb-4 tracking-tight" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1.2 }}>
              For My <span className="italic text-crimson">Thangamey</span>
            </motion.h1>
            <div className="mb-6"><RotatingText /></div>
            <motion.p className="text-cream/80 font-serif text-lg md:text-2xl mb-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>A universe made by your Chellamae</motion.p>
            <motion.p className="text-crimson/50 font-mono text-[10px] uppercase tracking-[0.4em] mb-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>Before our story begins… feel this first.</motion.p>

            <motion.button 
              onClick={() => setShowHeartMsg(true)}
              className="relative w-24 h-24 flex items-center justify-center group"
              initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 3, type: "spring" }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div 
                className="absolute inset-0 bg-crimson/20 rounded-full blur-2xl" 
                animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }}
              />
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-crimson fill-current drop-shadow-[0_0_15px_rgba(220,20,60,0.6)]">
                <path d="M50 85 C50 85 5 55 5 27 C5 13 16 5 27 5 C36 5 44 10 50 18 C56 10 64 5 73 5 C84 5 95 13 95 27 C95 55 50 85 50 85Z" />
              </svg>
              <span className="absolute -bottom-10 left-0 right-0 font-mono text-[8px] uppercase tracking-[0.3em] text-cream/40 group-hover:text-crimson transition-colors">Touch Here</span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div key="message" className="z-10" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", damping: 12 }}>
            <h2 className="text-4xl md:text-6xl text-cream font-serif italic mb-12">You are deeply loved.</h2>
            <motion.button 
              onClick={onComplete}
              className="px-12 py-4 rounded-full border border-crimson text-crimson font-mono text-xs tracking-[0.4em] uppercase hover:bg-crimson hover:text-cream transition-all duration-500 shadow-[0_0_30px_rgba(220,20,60,0.3)]"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            >
              Take Me There
            </motion.button>
            <div className="fixed inset-0 pointer-events-none">
              {Array.from({length: 20}).map((_, i) => (
                <motion.div 
                  key={i} className="absolute text-crimson text-2xl"
                  initial={{ x: "50%", y: "50%", opacity: 1, scale: 1 }}
                  animate={{ x: `${Math.random()*100}%`, y: `${Math.random()*100}%`, opacity: 0, scale: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                >♥</motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Scene 2: Road Bike Memory ───────────────────────────────────────────────

const RoadBikeScene = ({ onComplete }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-ink relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#4A1D1D] via-[#1A0A0A] to-ink z-0" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] perspective-[1000px] z-0">
        <div className="absolute inset-0 flex flex-col items-center">
          {Array.from({length: 8}).map((_, i) => (
            <motion.div 
              key={i} className="w-1 h-20 bg-white/10 mb-20"
              animate={{ y: [0, 800], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
            />
          ))}
        </div>
      </div>
      {Array.from({length: 6}).map((_, i) => (
        <motion.div 
          key={i} 
          className="absolute left-[10%] w-1 h-32 bg-yellow-500/20 blur-[1px] z-10"
          animate={{ x: [0, 100], y: [-200, 1000], opacity: [0, 1, 0], scale: [0.5, 2] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.4, ease: "linear" }}
        >
          <div className="w-4 h-4 bg-yellow-200/40 rounded-full blur-md absolute top-0 left-[-6px]" />
        </motion.div>
      ))}
      <div className="relative z-20 text-center space-y-12 px-6">
        <div className="space-y-4">
          <motion.p className="text-cream/90 font-serif italic text-2xl md:text-3xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5 }}>That ride with you…</motion.p>
          <motion.p className="text-cream/70 font-serif italic text-xl md:text-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1.5 }}>I wished the road never ended.</motion.p>
        </div>
        <motion.p className="text-crimson font-serif italic text-lg md:text-xl pt-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4, duration: 1.5 }}>Every road feels right with you beside me.</motion.p>
        <motion.button onClick={onComplete} className="mt-16 px-12 py-4 bg-crimson text-cream font-mono text-xs tracking-[0.5em] uppercase rounded-full shadow-[0_0_50px_rgba(220,20,60,0.4)]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 6 }} whileHover={{ scale: 1.05 }}>Next Memory</motion.button>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-500/5 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
};

// ─── Scene 3: Movie Theater Scene ───────────────────────────────────────────

const MovieTheaterScene = ({ onComplete }) => {
  const [textIndex, setTextIndex] = useState(0);
  const texts = [
    "Every movie with you\nbecame my favorite one.",
    "Because no story was better\nthan sitting beside you.",
    "Even the credits felt too short."
  ];

  useEffect(() => {
    if (textIndex < texts.length - 1) {
      const timer = setTimeout(() => setTextIndex(prev => prev + 1), 4000);
      return () => clearTimeout(timer);
    }
  }, [textIndex]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-ink relative overflow-hidden">
      {/* Theater Atmosphere */}
      <div className="absolute inset-0 bg-[#080808]" />
      
      {/* Projector Light Beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120vw] h-[100vh] z-0 pointer-events-none origin-top opacity-10">
        <div 
          className="w-full h-full" 
          style={{ 
            background: 'conic-gradient(from 180deg at 50% 0%, transparent 45deg, rgba(255,255,255,0.2) 50%, transparent 55deg)',
            filter: 'blur(40px)'
          }}
        />
        {/* Dust Particles */}
        {Array.from({length: 40}).map((_, i) => (
          <motion.div 
            key={i} 
            className="absolute bg-white/40 rounded-full"
            style={{ width: 1.5, height: 1.5, left: `${Math.random()*100}%`, top: `${Math.random()*100}%` }}
            animate={{ y: [0, 200, 0], x: [0, 50, 0], opacity: [0, 0.5, 0] }}
            transition={{ duration: 10 + Math.random()*10, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      {/* Screen */}
      <motion.div 
        className="relative z-10 w-[min(90vw,600px)] aspect-video bg-[#fafafa] rounded-sm flex items-center justify-center p-8 overflow-hidden"
        style={{ boxShadow: '0 0 100px rgba(255,255,255,0.15), 0 0 20px rgba(255,255,255,0.1)' }}
        animate={{ opacity: [0.95, 1, 0.95], scale: [1, 1.002, 1] }}
        transition={{ duration: 0.1, repeat: Infinity }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-cream/10 to-white/90" />
        <AnimatePresence mode="wait">
          <motion.p 
            key={textIndex}
            className="relative z-10 text-ink/80 font-serif italic text-2xl md:text-3xl text-center whitespace-pre-line"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1.5 }}
          >
            {texts[textIndex]}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      {/* Seat Silhouettes */}
      <div className="absolute bottom-0 w-full h-1/3 z-20 pointer-events-none flex flex-col justify-end">
        <svg viewBox="0 0 800 200" className="w-full fill-ink">
          {/* Back Rows */}
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x={i*70-20} y="80" width="60" height="120" rx="10" opacity="0.6" />
          ))}
          {/* Front Row */}
          {Array.from({length: 10}).map((_, i) => (
            <rect key={i} x={i*90-10} y="110" width="80" height="150" rx="15" />
          ))}
        </svg>
        
        {/* Couple Silhouette */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-32 flex items-end justify-center pb-2">
          <motion.div 
            className="w-32 h-24 bg-ink rounded-t-[50%] relative"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute bottom-full left-1/4 w-10 h-10 bg-ink rounded-full" />
            <div className="absolute bottom-full right-1/4 w-10 h-10 bg-ink rounded-full" />
            <div className="absolute -inset-2 bg-ink/40 blur-md -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Button */}
      {textIndex === texts.length - 1 && (
        <motion.button 
          onClick={onComplete}
          className="mt-20 z-30 px-12 py-4 rounded-full border border-crimson text-crimson font-mono text-xs tracking-[0.4em] uppercase hover:bg-crimson hover:text-cream transition-all duration-500 shadow-[0_0_30px_rgba(220,20,60,0.3)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          Next Memory
        </motion.button>
      )}
    </div>
  );
};

// ─── Rest of existing scenes (Step 2, 3, 4, 5) ────────────────────────────────

const EnvelopeScene = ({ onComplete }) => {
  const [opened, setOpened] = useState(false);
  const handleOpen = () => { setOpened(true); setTimeout(onComplete, 2200); };
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-ink relative overflow-hidden">
      <motion.p className="text-crimson/50 font-mono text-[10px] uppercase tracking-[0.5em] mb-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Something is waiting for you</motion.p>
      <motion.div className="relative w-[min(85vw,400px)] aspect-[1.4/1] cursor-pointer group" onClick={handleOpen} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2 }}>
        <div className="absolute inset-0 bg-crimson-dark rounded-lg shadow-2xl overflow-hidden" style={{ background: 'linear-gradient(145deg, #6B0000, #4A0000)' }}>
          <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)' }} />
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 280">
            <line x1="0" y1="280" x2="200" y2="140" stroke="white" strokeWidth="1" />
            <line x1="400" y1="280" x2="200" y2="140" stroke="white" strokeWidth="1" />
          </svg>
        </div>
        <motion.div className="absolute inset-0 z-20 origin-top" animate={opened ? { rotateX: 180, zIndex: 0 } : { rotateX: 0 }} transition={{ duration: 0.8 }}>
          <svg className="w-full h-full filter drop-shadow-lg" viewBox="0 0 400 200"><path d="M0,0 L400,0 L200,180 Z" fill="#8B0000" /><path d="M0,0 L400,0 L200,180 Z" fill="rgba(0,0,0,0.1)" /></svg>
          <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-12 h-12 bg-crimson-deep rounded-full border border-crimson flex items-center justify-center"><span className="text-crimson text-xl font-serif">♥</span></div>
        </motion.div>
        <motion.div className="absolute inset-x-6 bottom-4 h-[90%] bg-cream-dark rounded-sm shadow-md z-10" animate={opened ? { y: -80 } : { y: 0 }} transition={{ delay: 0.5, duration: 1 }} />
      </motion.div>
    </div>
  );
};

const LetterScene = ({ onComplete }) => {
  const content = `thangameyyyy!! I maybe failed you show you how much I loved you and how I loved everything you did but you didn’t fail in it 🎀✨ you keep me falling in love with you each and everyday! Even I’m getting to see my new kind of side with you which I never seeen my 20 years of life- you make MEEE HAPPIEST DAAAAAAAAAAA!!!! I can’t describe it in words but I want you 🫂😭 LOTSSS OF HUGSSSS AND LOVESSSSSSSSSS KISSESSS TO YOU I CANT REPAY IT WITH ANYTHING EXPECT! 🤍😭🫂 I know I'm not easy to love. I am stubborn and I breakdown constantly about the littlest things. I overthink ABOUT EVERYTHING! I'm an emotional roller coaster. But I promise that I willalwaysssss love yuhhhhh myyyy boiiiii! ✨🫂 I promise to give you all I possibly can give. I promise to hold your hand in every chance I get. I promise to always make sure you are taken care of and I promise to never let you go to bed upset, I kind of made you feel like that twice but I promise I will never let that happen againnnnn . I promise to give you all of my attention! I will always put you first as you do and I will always make sure you're smiling. ADDITIONAL NOTE: YOU GOT THE BEST SMILEEEEEEEE 😭🤌🏻 I mean it! I just love when you smileeeee it’s so pretty and warm beautiful smileeeeeee <33 just keeping smiling for meeeeeeeee!!! You will always remain as the PRETTIEST BOIII I ever known! 🫶🏻 you are so prefect with all those imperfections! YOU ARE GEMMMM!!! We had so many arguments and misunderstandings this past few weeks but still I chose to love yuhhhhh! Cause you make feel complete without talking to yuhhhh I feel so empty I dunno why? Maybe that explains that you mean a lot to me I guesss! ZARKXXXXX for always hearing my random idiotic talks and paragraphs! Awh my boiiii everything about yuhhhhhhh makes me so extremely happieeeeee and comfortable 🤍 SUKI DESUUUUUUU!!!!!!!`;
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-ink p-6 py-20 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-40 z-0">
        {["🌷","💗","🌹","💞","✨","🌷","💕","❤️"].map((e,i) => (
          <motion.span key={i} className="absolute text-2xl" style={{ left:`${Math.random()*100}%`, top:"110%" }} animate={{ y: [0,-window.innerHeight-100], opacity:[0,1,0] }} transition={{ duration:10+i, repeat:Infinity, delay:i*1.5 }}>{e}</motion.span>
        ))}
      </div>
      <motion.div className="relative z-10 w-full max-w-lg bg-cream-dark shadow-[0_50px_100px_rgba(0,0,0,0.8)] px-8 py-12" initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.5 }}>
        <p className="font-serif italic text-crimson-dark text-lg mb-2">My Dear Thangamey,</p>
        <div className="w-16 h-[1px] bg-crimson/20 mb-8" />
        <div className="space-y-6 max-h-[60vh] overflow-y-auto text-ink/90 font-serif text-sm md:text-base leading-relaxed">
          {content.split('. ').map((p, i) => <p key={i}>{p}.</p>)}
        </div>
        <div className="mt-12 text-right"><p className="font-serif italic text-crimson-dark">— Your Chellamae</p></div>
      </motion.div>
      <motion.button onClick={onComplete} className="mt-16 z-20 px-10 py-4 border border-crimson text-crimson font-mono text-xs tracking-[0.4em] uppercase hover:bg-crimson hover:text-cream transition-all duration-500">Enter Spider-Verse ◈</motion.button>
    </div>
  );
};

const SpiderVerseScene = ({ onComplete }) => {
  const cards = [{ title: "Tobey Universe", text: "Soft love & comfort", accent: "#8B5CF6", symbol: "◈" }, { title: "Andrew Universe", text: "Chaos, teasing, laughter", accent: "#16A34A", symbol: "◇" }, { title: "Tom Universe", text: "Future dreams together", accent: "#DC143C", symbol: "✦" }];
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-ink p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 z-0 grayscale"><svg viewBox="0 0 800 400" className="w-full absolute bottom-0 h-1/2">{Array.from({length: 15}).map((_, i) => <rect key={i} x={i*60} y={400 - Math.random()*300} width="40" height="400" fill="#111" stroke="#333" />)}</svg></div>
      <div className="relative z-20 text-center space-y-12 w-full max-w-sm">
        <h2 className="text-cream/50 font-mono text-[10px] uppercase tracking-[0.6em] mb-4">Every Dimension</h2>
        <h1 className="text-cream font-serif text-3xl md:text-5xl tracking-tight">Which universe holds us?</h1>
        <div className="space-y-4">{cards.map((c, i) => <div key={i} className="p-6 rounded-sm border border-white/5 bg-white/5 backdrop-blur-sm group hover:bg-white/10 text-left"><p className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: c.accent }}>{c.symbol} {c.title}</p><p className="font-serif italic text-cream/70">{c.text}</p></div>)}</div>
        <p className="text-crimson font-serif italic text-lg">"No matter the universe... I still choose you."</p>
        <button onClick={onComplete} className="w-full py-4 bg-crimson text-cream font-mono text-xs tracking-[0.5em] uppercase hover:bg-crimson-dark">Final Scene ✦</button>
      </div>
    </div>
  );
};

const FinalScene = ({ onReplay }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-ink p-8 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,0,0,0.1),transparent_70%)]" />
      <div className="relative z-10 space-y-8">
        <p className="text-crimson/50 font-mono text-[10px] uppercase tracking-[0.6em]">✦ end credits ✦</p>
        <h1 className="text-6xl md:text-8xl text-cream font-serif leading-tight">Happy Birthday,<br/><span className="italic text-crimson">Baka</span></h1>
        <p className="text-cream/70 font-serif italic text-xl md:text-2xl">You are my favorite timeline.</p>
        <p className="text-crimson font-mono text-sm tracking-widest uppercase">Suki desuuuuuu 🌹</p>
        <div className="w-24 h-24 mx-auto pt-8"><svg viewBox="0 0 100 100" fill="currentColor" className="text-crimson"><path d="M50 85 C50 85 5 55 5 27 C5 13 16 5 27 5 C36 5 44 10 50 18 C56 10 64 5 73 5 C84 5 95 13 95 27 C95 55 50 85 50 85Z" /></svg></div>
      </div>
      <div className="mt-16 flex flex-col items-center gap-6">
        <p className="text-cream/30 font-mono text-[8px] uppercase tracking-[0.4em]">— from your Chellamae, always —</p>
        <button onClick={onReplay} className="px-8 py-3 border border-cream/10 text-cream/40 font-mono text-[10px] uppercase tracking-widest hover:border-crimson/40 hover:text-crimson transition-all">↺ Replay Story</button>
      </div>
    </div>
  );
};

// ─── Root App ────────────────────────────────────────────────────────────────

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [step, setStep] = useState(0); // 0: Intro, 1: Bike, 2: Movie, 3: Envelope, 4: Letter, 5: Spider, 6: Final

  const next = () => setStep(s => s + 1);
  const replay = () => { setStep(0); setAuthenticated(false); };

  return (
    <div className="relative min-h-screen bg-ink select-none selection:bg-crimson/30 overflow-x-hidden">
      <FilmGrain />
      
      <AnimatePresence mode="wait">
        {!authenticated ? (
          <PasscodeGate key="passcode" onSuccess={() => setAuthenticated(true)} />
        ) : (
          <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <RainGlass />
            <Fog />
            <Stars />
            <FloatingWords />
            
            <div className="fixed inset-0 pointer-events-none z-50 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />

            <AnimatePresence mode="wait">
              {step === 0 && <IntroPage key="intro" onComplete={next} />}
              {step === 1 && <RoadBikeScene key="bike" onComplete={next} />}
              {step === 2 && <MovieTheaterScene key="movie" onComplete={next} />}
              {step === 3 && <EnvelopeScene key="envelope" onComplete={next} />}
              {step === 4 && <LetterScene key="letter" onComplete={next} />}
              {step === 5 && <SpiderVerseScene key="spider" onComplete={next} />}
              {step === 6 && <FinalScene key="final" onReplay={replay} />}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
