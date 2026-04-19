import { motion } from "framer-motion";
import { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Stars, Torus, Octahedron, Icosahedron } from "@react-three/drei";

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function FloatingShapes() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <Icosahedron args={[1, 0]} position={[-4, 2, -5]}>
          <meshStandardMaterial color="#00BFFF" wireframe opacity={0.3} transparent />
        </Icosahedron>
      </Float>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
        <Torus args={[0.8, 0.2, 16, 32]} position={[4, -1, -3]} rotation={[1, 0, 0]}>
          <meshStandardMaterial color="#7B2FBE" wireframe />
        </Torus>
      </Float>
      <Float speed={1} rotationIntensity={2} floatIntensity={1}>
        <Octahedron args={[1.2]} position={[-3, -2, -4]}>
          <meshStandardMaterial color="#ffffff" wireframe opacity={0.1} transparent />
        </Octahedron>
      </Float>
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={2.5}>
        <Icosahedron args={[0.7, 0]} position={[3, 3, -6]}>
          <meshStandardMaterial color="#7B2FBE" wireframe opacity={0.4} transparent />
        </Icosahedron>
      </Float>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00BFFF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7B2FBE" />
    </>
  );
}

function CSSParticles() {
  const particles = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: `${Math.random() * 3 + 1}px`,
    duration: `${Math.random() * 10 + 5}s`,
    delay: `${Math.random() * 5}s`,
    color: i % 3 === 0 ? "#00BFFF" : i % 3 === 1 ? "#7B2FBE" : "#ffffff",
    opacity: Math.random() * 0.5 + 0.1,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-pulse"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [webglSupported, setWebglSupported] = useState(false);

  useEffect(() => {
    setMounted(true);
    setWebglSupported(isWebGLAvailable());
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {mounted && webglSupported && (
        <div className="absolute inset-0 z-0 opacity-60">
          <Suspense fallback={null}>
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
              <FloatingShapes />
            </Canvas>
          </Suspense>
        </div>
      )}

      {mounted && !webglSupported && (
        <div className="absolute inset-0 z-0 opacity-60">
          <CSSParticles />
        </div>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#00bfff0a_0%,_transparent_60%)] z-0" />

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-3"
        >
          <span className="font-mono text-primary text-xs md:text-sm uppercase tracking-[0.4em]">
            Brandstory Relax &nbsp;&#x2022;&nbsp; by Ayush
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease: "easeOut" }}
        >
          <h1
            className="text-7xl md:text-9xl lg:text-[11rem] font-black uppercase tracking-tighter mb-5 leading-none"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #c0c0c0 45%, #00BFFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 40px rgba(0,191,255,0.25))",
            }}
          >
            AYUSH
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-3 md:gap-6 font-mono text-xs text-muted-foreground uppercase tracking-widest mb-10"
        >
          {["AI Art Designer", "Vibe Coder", "Book Writer", "YouTuber"].map((role, i) => (
            <span key={i} className="hover:text-primary transition-colors cursor-default">
              {role}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex gap-4 flex-wrap justify-center"
        >
          <button
            data-testid="button-explore-gallery"
            onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
            className="font-mono text-xs uppercase tracking-widest border border-primary text-primary px-7 py-3.5 rounded-full hover:bg-primary hover:text-black transition-all duration-300 cursor-pointer"
          >
            View Gallery
          </button>
          <a
            href="https://www.youtube.com/@brandstory1258"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-youtube"
            className="font-mono text-xs uppercase tracking-widest border border-white/20 text-white/60 px-7 py-3.5 rounded-full hover:border-red-500/50 hover:text-red-400 transition-all duration-300"
          >
            YouTube
          </a>
          <a
            href="https://instagram.com/ayush2007368"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-instagram"
            className="font-mono text-xs uppercase tracking-widest border border-white/20 text-white/60 px-7 py-3.5 rounded-full hover:border-pink-500/50 hover:text-pink-400 transition-all duration-300"
          >
            Instagram
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.7 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <button
            data-testid="button-scroll-down"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors cursor-pointer bg-transparent border-0"
          >
            <span className="font-mono text-xs uppercase tracking-widest mb-2">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-primary to-transparent animate-pulse" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
