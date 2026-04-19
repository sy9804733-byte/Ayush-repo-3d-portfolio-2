import { motion } from "framer-motion";
import book1 from "../assets/book1.png";
import book2 from "../assets/book2.png";

const books = [
  {
    cover: book1,
    title: "The Laws of the Digital World",
    subtitle: "Chapter 2: The Algorithm as Sovereign",
    desc: "Once, kings ruled through divine right. Now, algorithms rule through data. A gripping exploration of how technology became the new sovereign — and what we owe to the systems that shape us.",
    tag: "Non-Fiction / Technology",
    href: "https://www.inkitt.com/stories/1714716/chapters/4",
    cta: "Read on Inkitt",
  },
  {
    cover: book2,
    title: "The Vibe Code",
    subtitle: "Stories from the intersection of art and code",
    desc: "What happens when you stop coding for function and start coding for feeling? A collection of ideas, experiments, and quiet rebellions from a creator who builds things just to see how they look.",
    tag: "Creative / Essay",
    href: "https://www.inkitt.com/",
    cta: "Coming Soon",
  },
];

export function Books() {
  return (
    <div className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm uppercase tracking-[0.3em] mb-4 block">Written Works</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-4">
            The <span className="text-primary">Books</span>
          </h2>
          <p className="font-mono text-muted-foreground max-w-xl mx-auto">
            Words as architecture. Stories as systems. Ideas that outlast the scroll.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {books.map((book, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl overflow-hidden border border-border/30 group cursor-crosshair"
              data-testid={`book-card-${i}`}
            >
              <div className="relative overflow-hidden h-72">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-xs bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full uppercase tracking-wider">
                    {book.tag}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{book.title}</h3>
                <p className="font-mono text-xs text-primary mb-3">{book.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{book.desc}</p>
                <a
                  href={book.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-book-${i}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary border border-primary/30 px-5 py-2 rounded-full hover:bg-primary/10 hover:border-primary transition-all duration-300"
                >
                  {book.cta}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
