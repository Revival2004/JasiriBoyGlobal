import { Link, useLocation } from "wouter";
import { Menu, X, Instagram, Facebook, Youtube } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logoSrc from "@assets/image_1775165299572.png";

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/>
    </svg>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/what-we-do", label: "What We Do" },
    { href: "/partners", label: "Partners" },
    { href: "/resources", label: "Resources" },
    { href: "/contact", label: "Contact" },
    { href: "/join", label: "Join Us" },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {/* Top row: Logo + Title centered */}
        <div className="container mx-auto px-4 py-3 flex flex-col items-center gap-2">
          <Link href="/" className="flex items-center gap-4 group" data-testid="link-logo">
            <div className="w-28 h-28 rounded-full overflow-hidden bg-[#0b5e30] ring-4 ring-primary/40 group-hover:ring-primary/70 transition-all shadow-md flex-shrink-0 flex items-center justify-center">
              <img
                src={logoSrc}
                alt="JasiriBoy Foundation"
                className="w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-3xl font-bold text-primary tracking-tight leading-tight">
                JasiriBoy Foundation
              </span>
              <span className="text-sm font-medium text-amber-600 tracking-widest uppercase mt-0.5">
                Raising Informed Masculinity
              </span>
            </div>
          </Link>
        </div>

        {/* Bottom row: Nav links centered */}
        <div className="border-t border-border/30 bg-background/80">
          <div className="container mx-auto px-4">
            {/* Desktop nav */}
            <nav className="hidden md:flex items-center justify-center gap-8 h-11">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide uppercase transition-colors hover:text-primary ${
                    location === link.href
                      ? "text-primary border-b-2 border-primary pb-0.5"
                      : "text-muted-foreground"
                  }`}
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-5 ml-2">
                <Link href="/join" data-testid="link-nav-join">Join the Movement</Link>
              </Button>
            </nav>

            {/* Mobile toggle */}
            <div className="md:hidden flex justify-end py-2">
              <button
                className="p-2 text-foreground"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border/40 bg-background pb-4 px-4 shadow-lg">
            <nav className="flex flex-col gap-4 mt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base font-medium transition-colors hover:text-primary ${
                    location === link.href ? "text-primary" : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="w-full mt-2 rounded-full">
                <Link href="/join" onClick={() => setMobileMenuOpen(false)}>Join the Movement</Link>
              </Button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-foreground text-background py-16 mt-20">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logoSrc}
                alt="JasiriBoy Foundation"
                className="h-16 w-auto rounded-xl"
              />
              <h3 className="font-serif text-3xl font-bold text-primary">JasiriBoy Foundation</h3>
            </div>
            <p className="text-muted text-lg mb-6 max-w-md">Raising Informed Masculinity.</p>
            <p className="text-muted/80 mb-6 max-w-md">
              A movement to raise informed, emotionally aware, and purpose-driven men who can build strong families and stable communities.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-xl font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-muted/80">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/what-we-do" className="hover:text-primary transition-colors">What We Do</Link></li>
              <li><Link href="/resources" className="hover:text-primary transition-colors">Resources</Link></li>
              <li><Link href="/partners" className="hover:text-primary transition-colors">Partner With Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-xl font-semibold mb-4 text-white">Contact</h4>
            <ul className="flex flex-col gap-3 text-muted/80">
              <li>0713 289 710</li>
              <li>0798 756 495</li>
              <li>revivalthuranira@gmail.com</li>
            </ul>
          </div>
        </div>
        {/* Our Platforms */}
        <div className="container mx-auto px-4 mt-16 pt-10 border-t border-muted/20">
          <h4 className="font-serif text-xl font-semibold text-white text-center mb-8">Our Platforms</h4>
          <div className="flex flex-wrap justify-center gap-6">
            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@iamjasiriboy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white group-hover:text-primary">
                <TikTokIcon size={26} />
              </div>
              <span className="text-xs text-muted/70 group-hover:text-primary transition-colors">@iamjasiriboy</span>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/jasiriboyfoundation"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white group-hover:text-primary">
                <Instagram size={26} />
              </div>
              <span className="text-xs text-muted/70 group-hover:text-primary transition-colors">jasiriboyfoundation</span>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/jasiriboyfoundation"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white group-hover:text-primary">
                <Facebook size={26} />
              </div>
              <span className="text-xs text-muted/70 group-hover:text-primary transition-colors">Jasiriboy Foundation</span>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@jasiriboyfoundationglobal"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white group-hover:text-primary">
                <Youtube size={26} />
              </div>
              <span className="text-xs text-muted/70 group-hover:text-primary transition-colors">Jasiriboy Foundation Global</span>
            </a>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-10 pt-8 border-t border-muted/20 text-center text-muted/60 text-sm">
          &copy; {new Date().getFullYear()} JasiriBoy Foundation. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
