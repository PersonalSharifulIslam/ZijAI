import React from 'react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <img src="/logo-white-transparent.svg?v=20261223h" alt="Zij AI logo" className="h-12 sm:h-14 w-auto aspect-[1367/995] object-contain shrink-0" />
              <span className="text-3xl font-heading font-bold italic text-white">Zij Platform</span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-sm">
              Building the future of technology on the foundation of trust, fairness, and responsible innovation.
            </p>
            {/* Parent Company Link */}
            <a
              href="https://www.themuslim.company/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors mb-4 group"
            >
              <span className="w-5 h-5 rounded-full bg-white/10 group-hover:bg-primary/20 flex items-center justify-center text-[10px] font-bold transition-colors">M</span>
              <span>The Technology Division of <strong className="text-white/70 group-hover:text-primary transition-colors">The Muslim Company</strong></span>
              <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
            <div className="block">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Platform In Deployment
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Products</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/products/zij-ai" className="hover:text-white transition-colors">Zij AI</Link></li>
              <li><Link href="/products/zij-voice" className="hover:text-white transition-colors">Zij Voice</Link></li>
              <li><Link href="/products/zij-guardian" className="hover:text-white transition-colors">Zij Guardian</Link></li>
              <li><Link href="/products/zij-key" className="hover:text-white transition-colors">Zij Key</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/mission" className="hover:text-white transition-colors">Mission & Vision</Link></li>
              <li><Link href="/ethics" className="hover:text-white transition-colors">Ethics</Link></li>
              <li><Link href="/founder" className="hover:text-white transition-colors">Founder</Link></li>
              <li>
                <a
                  href="https://www.themuslim.company/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  Parent Company
                  <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/features" className="hover:text-white transition-colors">Platform Features</Link></li>
              <li><Link href="/technology" className="hover:text-white transition-colors">Technology Standards</Link></li>
              <li><Link href="/why-zij" className="hover:text-white transition-colors">Why Zij AI</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-col gap-1.5">
            <span>© {new Date().getFullYear()} Zij Platform Inc™. All rights reserved.</span>
            <span>
              A Division of{' '}
              <a
                href="https://www.themuslim.company/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white/60 hover:text-primary transition-colors underline underline-offset-2"
              >
                The Muslim Company
              </a>{' '}
              — A Prophetic Model Business Group.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Founded by <strong className="text-white/60">Shariful Islam</strong></span>
            <a href="mailto:contact@zij.ai" className="hover:text-white transition-colors">contact@zij.ai</a>
            <a
              href="https://www.themuslim.company/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              themuslim.company ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
