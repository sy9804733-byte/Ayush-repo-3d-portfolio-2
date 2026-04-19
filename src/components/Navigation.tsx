import { useState, useEffect } from "react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Gallery", href: "#gallery" },
    { name: "Books", href: "#books" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/85 backdrop-blur-md border-b border-border/30 py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <button
          onClick={(e) => { e.preventDefault(); document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" }); }}
          className="flex flex-col leading-none bg-transparent border-0 cursor-pointer text-left"
          data-testid="nav-logo"
        >
          <span className="text-xl font-black tracking-widest hover:text-primary transition-colors uppercase">
            Brandstory<span className="text-primary">.</span>
          </span>
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.2em]">by Ayush</span>
        </button>

        <div className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="text-muted-foreground hover:text-white transition-colors"
              data-testid={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://ayush-art-visions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-link-art"
            className="border border-primary/40 text-primary px-4 py-2 rounded-full hover:bg-primary/10 hover:border-primary transition-all"
          >
            Art Site
          </a>
        </div>

        <button
          className="md:hidden text-white bg-transparent border-0 cursor-pointer p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          data-testid="nav-menu-toggle"
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border/30 px-4 py-6 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-white transition-colors py-2"
              data-testid={`nav-mobile-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
