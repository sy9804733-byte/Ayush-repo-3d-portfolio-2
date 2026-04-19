import { motion } from "framer-motion";
import { Code, Palette, BookOpen, Music } from "lucide-react";
import { SiYoutube } from "react-icons/si";

const skills = [
  {
    title: "AI Art",
    icon: Palette,
    desc: "500+ AI-generated wallpapers. Cyberpunk, surreal, abstract — crafted with prompts and precision. Available at ayush-art-visions.vercel.app.",
    color: "text-primary",
    stat: "500+ works",
  },
  {
    title: "Vibe Coder",
    icon: Code,
    desc: "Building digital experiences that feel alive. React, Three.js, Framer Motion. Code for the aesthetic, not just the function.",
    color: "text-secondary",
    stat: "Full-stack",
  },
  {
    title: "Book Writer",
    icon: BookOpen,
    desc: "Author of The Laws of the Digital World on Inkitt — exploring algorithms, power, and what it means to exist in the digital age.",
    color: "text-white",
    stat: "Published on Inkitt",
  },
  {
    title: "Content Creator",
    icon: SiYoutube,
    desc: "74 videos on YouTube @brandstory1258. Chill edits, music vibes, and reels on Instagram @ayush2007368. 41K+ total views.",
    color: "text-red-400",
    stat: "41K+ views",
  },
];

export function Skills() {
  return (
    <div className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-primary text-sm uppercase tracking-[0.3em] mb-4 block">What I do</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">
            Four <span className="text-primary">Dimensions</span>
          </h2>
          <p className="font-mono text-muted-foreground max-w-2xl mx-auto text-sm">The pillars of the Brandstory Relax universe.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="glass-card p-8 rounded-xl flex flex-col items-start group border-border/30 hover:border-primary/30 transition-all duration-300 cursor-crosshair"
              data-testid={`skill-card-${skill.title.toLowerCase().replace(/\s/g, "-")}`}
            >
              <skill.icon className={`w-10 h-10 mb-5 ${skill.color} group-hover:scale-110 transition-transform`} strokeWidth={1} />
              <h3 className="text-xl font-bold mb-1 uppercase tracking-wide">{skill.title}</h3>
              <span className={`font-mono text-xs ${skill.color} mb-4 uppercase tracking-widest`}>{skill.stat}</span>
              <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                {skill.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
