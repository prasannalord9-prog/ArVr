import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Zap, Box, Smartphone, Cpu, Compass, Layers, Sparkles, Github, Linkedin, Mail } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


// --- Setup GSAP plugins ---
gsap.registerPlugin(ScrollTrigger);

// Utility: framer variants
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" } })
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

// Floating Card component
function FloatingCard({ icon: Icon, title, text, i }) {
  return (
    <motion.div
      custom={i}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="group relative rounded-2xl p-6 bg-white/80 dark:bg-zinc-900/70 backdrop-blur border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/0 via-fuchsia-500/0 to-cyan-500/0 group-hover:from-indigo-500/10 group-hover:via-fuchsia-500/10 group-hover:to-cyan-500/10 transition-colors" />
      <div className="relative flex items-start gap-4">
        <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Hero Animated Orbs using GSAP
function HeroFX() {
  const wrapRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, yoyo: true });
      tl.to(".orb", { xPercent: 6, yPercent: -8, rotate: 10, duration: 6, ease: "sine.inOut" }, 0)
        .to(".orb2", { xPercent: -8, yPercent: 10, rotate: -8, duration: 7, ease: "sine.inOut" }, 0)
        .to(".orb3", { xPercent: 4, yPercent: -6, rotate: 6, duration: 5, ease: "sine.inOut" }, 0);
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 -z-10 overflow-hidden"> 
      <div className="orb absolute -top-24 -left-24 w-80 h-80 rounded-full bg-gradient-to-br from-indigo-500/40 to-cyan-400/40 blur-3xl" />
      <div className="orb2 absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-fuchsia-500/40 to-pink-400/40 blur-3xl" />
      <div className="orb3 absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-emerald-500/40 to-teal-400/40 blur-3xl" />
    </div>
  );
}

export default function ARVRShowcase() {
  const heroRef = useRef(null);
  const pinRef = useRef(null);

  // Scroll-triggered parallax & pin
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on hero heading
      gsap.to("#hero-heading", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "+=60%", scrub: true }
      });

      // Pin the demo panel
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top center",
        end: "+=100%",
        pin: true,
        pinSpacing: true
      });

      // Reveal sections with stagger
      gsap.utils.toArray(".reveal-up").forEach((el, ) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" }
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
    
    
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-blue-400 border-b border-zinc-200/60 dark:border-zinc-900">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3 ">
          <a href="#" className="flex items-center gap-2 font-bold tracking-tight text-lg">
            <Box className="w-6 h-6" /> AR/VR Studio Website
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-black">
         
            <a href="#features" className="hover:opacity-80">Features📌</a>
            <a href="#demos" className="hover:opacity-80">Demos⏺️</a>
            <a href="#stack" className="hover:opacity-80">Tech Stack🤖</a>
            <a href="#cta" className="hover:opacity-80">Get Started🚀</a>
       
          </div>
          <a href="#cta" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 hover:opacity-60">
            <Sparkles className="w-4 h-4" /> Try Now
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden">
        <HeroFX />
        <div className="max-w-6xl mx-auto px-4 py-24 md:py-28 lg:py-36">
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight"
          >
            Build Immersive <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-cyan-500">AR & VR</span> Experiences in React
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-2xl mt-5 text-zinc-600 dark:text-zinc-400"
          >
           we are seamlessly blending 3D, motion, and real-world interaction.
From WebXR scenes to device-ready prototypes, ship stunning experiences faster with reusable components and smooth performance.
          </motion.p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <motion.a
              whileTap={{ scale: 0.98 }}
              whileHover={{ scale: 1.02 }}
              href="#demos"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white shadow hover:shadow-lg"
            >
              <Play className="w-4 h-4" /> View Demos
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.98 }}
              whileHover={{ scale: 1.02 }}
              href="#stack"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700"
            >
              <ArrowRight className="w-4 h-4" /> Explore Stack
            </motion.a>
          </div>

          {/* 3D-ish Cards */}
          <div className="mt-14 grid md:grid-cols-3 gap-6 perspective-1000">
            {[{
              icon: Smartphone, title: "Augmented Reality", text: "Place virtual objects into the real world with WebXR and hit‑tested anchors."
            },{
              icon: Layers, title: "Virtual Reality", text: "Enter fully immersive scenes that respond to head and hand input."
            },{
              icon: Cpu, title: "Performance", text: "GSAP timelines + Framer Motion for silky 60fps UI animations."
            }].map((c, i) => (
              <motion.div key={i}
                initial={{ rotateX: 6, rotateY: -6, opacity: 0, y: 20 }}
                whileInView={{ rotateX: 0, rotateY: 0, opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="rounded-2xl bg-white/80 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 shadow-lg p-6 [transform-style:preserve-3d]"
              >
                <div className="flex items-start gap-4">
                  <c.icon className="w-6 h-6" />
                  <div>
                    <h3 className="text-lg font-semibold">{c.title}</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{c.text}</p>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-4 text-xs text-zinc-500">
                  Placeholder for your canvas/webxr scene
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 md:py-28 bg-gradient-to-b from-transparent to-zinc-50 dark:to-zinc-900">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold">What you get</motion.h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400 max-w-2xl">Prewired animation stack and clean components to ship quickly.</p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <FloatingCard i={0} icon={Zap} title="GSAP ScrollMagic" text="Pinned panels, parallax, and timeline choreography out of the box." />
            <FloatingCard i={1} icon={Compass} title="Framer Motion UI" text="Micro‑interactions for buttons, menus, and cards with springy motion." />
            <FloatingCard i={2} icon={Box} title="Tailwind Design" text="Beautiful, responsive layout with modern gradients and glass UI." />
          </div>
        </div>
      </section>

      {/* Demos with a pinned panel */}
      <section id="demos" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-start">
          <div className="reveal-up">
            <h2 className="text-3xl md:text-4xl font-bold">Live Demos</h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">Swap the placeholders below with your <code>@react-three/fiber</code> canvas, WebXR polyfills, or video captures.</p>

            <div className="mt-6 space-y-6">
              {[
                {
                  label: "What is what in AR/VR",
                  url: "https://www.youtube.com/watch?v=qU0Go5JM3Cg",
                },
                {
                  label: "AR vs VR",
                  url: "https://www.youtube.com/watch?v=MIZ1rxlEa04&pp=ygUjaG93IHRvIGxlYXJuIGFyIGFuZCB2ciBiZXN0IGNoYW5uZWw%3D",
                },
              ].map((demo, i) => (
                <motion.div
                  key={demo.label}
                  className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="aspect-video flex flex-col items-center justify-center text-zinc-500 text-sm p-4">
                    <p className="mb-2">{demo.label}</p>
                    <a
                      href={demo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 underline"
                    >
                      Watch this video on YouTube
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div ref={pinRef} className="reveal-up sticky top-28">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur p-6 shadow-xl">
              <h3 className="text-xl font-semibold">Pinned Walkthrough</h3>
              <ol className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400 list-decimal list-inside">
                <li>Tap objects to place in AR; drag to move.</li>
                <li>Use WASD + mouse for VR free‑look.</li>
                <li>Switch themes (☀️/🌙) and watch UI animate.</li>
              </ol>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                <Play className="w-4 h-4" /> Launch Interactive Demo
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="py-20 md:py-28 bg-gradient-to-t from-transparent to-zinc-50 dark:to-zinc-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold">Tech Stack</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "React + Vite", d: "Instant HMR and DX bliss." },
              { t: "Tailwind CSS", d: "Utility‑first styling, responsive by default." },
              { t: "GSAP + ScrollTrigger", d: "Timeline and scroll‑bound effects." },
              { t: "Framer Motion", d: "Orchestrated UI animations & gestures." },
            ].map((x, i) => (
              <motion.div key={x.t} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5"
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn}
              >
                <h3 className="font-semibold">{x.t}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{x.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Start building today</h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">Fork this starter, connect your 3D scenes, and publish a polished AR/VR landing in minutes.</p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
          <motion.form
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6"
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! We'll be in touch."); }}
          >
            <div className="grid gap-4">
              <input placeholder="Name" className="px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 outline-none" />
              <input type="email" placeholder="Email" className="px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 outline-none" />
              <textarea placeholder="Tell us about your AR/VR idea" rows={4} className="px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 outline-none" />
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 text-white">
              <Mail className="w-4 h-4" /> Request a Demo
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="max-w-6xl mx-auto px-4 text-sm text-zinc-500 flex flex-col md:flex-row gap-4 items-center justify-between">
          <p>© {new Date().getFullYear()} AR/VR Studio. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#features" className="hover:opacity-80">Features</a>
            <a href="#demos" className="hover:opacity-80">Demos</a>
            <a href="#stack" className="hover:opacity-80">Stack</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
