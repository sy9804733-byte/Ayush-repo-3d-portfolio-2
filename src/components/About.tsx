import { motion } from "framer-motion";

const stats = [
  { label: "Wallpapers", value: "500+" },
  { label: "Downloads", value: "10K+" },
  { label: "IG Followers", value: "1.7K" },
  { label: "YT Views", value: "41K+" },
];

export function About() {
  return (
    <div className="py-32 relative min-h-screen flex items-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <span className="font-mono text-primary text-sm uppercase tracking-[0.3em] mb-4 block">The Creator</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              BRANDSTORY <span className="text-primary">RELAX</span>
            </h2>

            <div className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden group mb-12">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 space-y-5 text-base md:text-lg font-mono text-gray-300 leading-relaxed text-left">
                <p>
                  Hey, I'm <span className="text-white font-bold">Ayush</span> — the person behind Brandstory Relax.
                  I create <span className="text-primary font-bold">AI-generated digital art</span>, craft chill
                  edits on YouTube and Instagram, write stories, and code experiences that vibe.
                </p>
                <p>
                  My art site has over <span className="text-white font-bold">500+ AI wallpapers</span> downloaded
                  more than <span className="text-white font-bold">10,000 times</span>. I believe in creating things
                  that make people pause, feel something, and save to their phone at 2am.
                </p>
                <p>
                  When I'm not making art or editing reels, I'm writing on Inkitt — exploring the intersection of
                  technology, power, and the digital world in my book{" "}
                  <a
                    href="https://www.inkitt.com/stories/1714716"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    The Laws of the Digital World
                  </a>
                  .
                </p>
                <p className="text-muted-foreground italic text-sm">
                  "DM me if you like chill edits."
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center p-6 border border-border/30 rounded-xl bg-card/30 hover:border-primary/30 transition-colors"
                  data-testid={`stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <span className="font-black text-3xl text-primary mb-1">{stat.value}</span>
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
