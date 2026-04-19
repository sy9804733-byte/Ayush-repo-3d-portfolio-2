import { motion } from "framer-motion";
import gallery1 from "../assets/gallery1.png";
import gallery2 from "../assets/gallery2.png";
import gallery3 from "../assets/gallery3.png";
import gallery4 from "../assets/gallery4.png";

const artworks = [
  { src: gallery1, title: "Neon Metropolis", tag: "Cyberpunk" },
  { src: gallery2, title: "Neural Cosmos", tag: "Abstract AI" },
  { src: gallery3, title: "Void Geometry", tag: "Digital Art" },
  { src: gallery4, title: "Data Soul", tag: "Generative" },
];

const stats = [
  { value: "500+", label: "AI Wallpapers" },
  { value: "10K+", label: "Downloads" },
  { value: "5", label: "Categories" },
];

export function Gallery() {
  return (
    <div className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm uppercase tracking-[0.3em] mb-4 block">Visual Works</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">
            AI Art <span className="text-primary">Gallery</span>
          </h2>
          <p className="font-mono text-muted-foreground max-w-xl mx-auto mb-10">
            Stunning wallpapers for your phone. AI-generated with creativity and precision — discover the prompts behind each piece.
          </p>

          <div className="flex justify-center gap-10 mb-4">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl font-black text-primary">{s.value}</div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {artworks.map((art, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
              className="relative group overflow-hidden rounded-2xl border border-border/30 cursor-crosshair"
              data-testid={`gallery-card-${i}`}
            >
              <img
                src={art.src}
                alt={art.title}
                className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="font-mono text-xs text-primary uppercase tracking-widest mb-1 block">{art.tag}</span>
                <h3 className="text-xl font-bold text-white">{art.title}</h3>
              </div>
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12 flex flex-wrap gap-4 justify-center"
        >
          <a
            href="https://ayush-art-visions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-art-visions"
            className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest text-primary border border-primary/30 px-8 py-4 rounded-full hover:bg-primary/10 hover:border-primary transition-all duration-300"
          >
            Browse 500+ Wallpapers
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="https://ayush-art-gallery-2026.vercel.app/#gallery"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-art-gallery"
            className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest text-muted-foreground border border-border/40 px-8 py-4 rounded-full hover:text-white hover:border-white/40 transition-all duration-300"
          >
            Art Gallery 2026
          </a>
        </motion.div>
      </div>
    </div>
  );
}
