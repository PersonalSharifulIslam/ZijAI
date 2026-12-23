import React from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Products', href: '/products', hasDropdown: true },
  { label: 'Features', href: '/features' },
  { label: 'Why Zij', href: '/why-zij' },
  { label: 'Technology', href: '/technology' },
  { label: 'About', href: '/about' },
];

const PRODUCTS = [
  { name: 'Zij AI', href: '/products/zij-ai', desc: 'Ethical Intelligence' },
  { name: 'Zij Voice', href: '/products/zij-voice', desc: 'Command & Control' },
  { name: 'Zij Guardian', href: '/products/zij-guardian', desc: 'Device Protection' },
  { name: 'Zij Key', href: '/products/zij-key', desc: 'Hardware Verification' },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <img src="/logo.svg?v=20261223d" alt="Zij AI logo" className="h-12 sm:h-14 w-auto object-contain rounded-lg shrink-0" />
          <span className="flex flex-col">
          <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 700 }} className="text-2xl tracking-tight text-white group-hover:text-primary transition-colors">Zij.AI</span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto transition-all">Zij Platform Inc™</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <div key={link.label} className="relative group">
              <Link href={link.href} className="text-sm font-medium text-white/80 hover:text-white transition-colors flex items-center gap-1">
                {link.label}
                {link.hasDropdown && <ChevronDown className="w-3 h-3 opacity-50 group-hover:rotate-180 transition-transform" />}
              </Link>
              
              {link.hasDropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200">
                  <div className="glass-panel p-2 rounded-xl w-64 shadow-2xl">
                    {PRODUCTS.map((prod) => (
                      <Link key={prod.name} href={prod.href} className="block p-3 hover:bg-white/5 rounded-lg transition-colors">
                        <div className="text-sm font-semibold text-white">{prod.name}</div>
                        <div className="text-xs text-muted-foreground">{prod.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/contact" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Contact</Link>
          <Link href="/contact" className="glow-effect px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors flex items-center gap-2">
            Request Access <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/5 p-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <div key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-lg font-medium text-white block py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-4 border-l border-white/10 mt-2 flex flex-col gap-2">
                      {PRODUCTS.map((prod) => (
                        <Link 
                          key={prod.name} 
                          href={prod.href} 
                          className="text-white/70 py-1 block text-sm"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {prod.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="h-px bg-white/10 my-4" />
              <Link 
                href="/contact" 
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-center font-bold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Request Access
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
