import { motion } from "framer-motion";
import { SiYoutube, SiInstagram } from "react-icons/si";
import { BookOpen, Palette, Mail, ExternalLink } from "lucide-react";

const socials = [
  {
    name: "YouTube",
    handle: "@brandstory1258",
    desc: "74 videos  •  41,078 views  •  Brand Story Relax",
    icon: SiYoutube,
    href: "https://www.youtube.com/@brandstory1258",
    color: "text-red-500",
    border: "hover:border-red-500/40",
    bg: "hover:bg-red-500/5",
  },
  {
    name: "Instagram",
    handle: "@ayush2007368",
    desc: "109 posts  •  1,726 followers  •  Chill edits & reels",
    icon: SiInstagram,
    href: "https://instagram.com/ayush2007368",
    color: "text-pink-400",
    border: "hover:border-pink-500/40",
    bg: "hover:bg-pink-500/5",
  },
  {
    name: "AI Art Visions",
    handle: "ayush-art-visions.vercel.app",
    desc: "500+ wallpapers  •  10K+ downloads",
    icon: Palette,
    href: "https://ayush-art-visions.vercel.app/",
    color: "text-primary",
    border: "hover:border-primary/40",
    bg: "hover:bg-primary/5",
  },
  {
    name: "Inkitt Stories",
    handle: "The Laws of the Digital World",
    desc: "Read Ayush's published story",
    icon: BookOpen,
    href: "https://www.inkitt.com/stories/1714716",
    color: "text-secondary",
    border: "hover:border-secondary/40",
    bg: "hover:bg-secondary/5",
  },
];

export function Contact() {
  return (
    <div className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/8 via-background to-background z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm uppercase tracking-[0.3em] mb-4 block">Connect</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-6">
            Enter the <span className="text-primary">Universe</span>
          </h2>
          <p className="font-mono text-muted-foreground max-w-xl mx-auto">
            Find Ayush across the digital multiverse. Follow the signal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-16">
          {socials.map((social, i) => (
            <motion.a
              key={i}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className={`glass-card p-6 rounded-xl border border-border/30 ${social.border} ${social.bg} flex items-center gap-5 group transition-all duration-300 cursor-pointer`}
              data-testid={`link-social-${social.name.toLowerCase().replace(/\s/g, "-")}`}
            >
              <div className={`${social.color} flex-shrink-0`}>
                <social.icon className="w-8 h-8" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold uppercase tracking-wider text-white mb-1">{social.name}</div>
                <div className={`font-mono text-xs ${social.color} mb-1`}>{social.handle}</div>
                <div className="font-mono text-xs text-muted-foreground">{social.desc}</div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="font-mono text-xs text-muted-foreground mb-4 uppercase tracking-widest">Or slide into the DMs</p>
          <a
            href="https://instagram.com/ayush2007368"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-dm"
            className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest text-pink-400 border border-pink-500/30 px-8 py-3 rounded-full hover:bg-pink-500/10 hover:border-pink-400 transition-all duration-300"
          >
            <SiInstagram className="w-4 h-4" />
            DM @ayush2007368
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-24"
        >
          <div className="font-mono text-xs text-muted-foreground/40 uppercase tracking-[0.3em]">
            Brandstory Relax  &mdash;  by Ayush  &copy; 2026  &mdash;  India
          </div>
        </motion.div>
      </div>
    </div>
  );
}
