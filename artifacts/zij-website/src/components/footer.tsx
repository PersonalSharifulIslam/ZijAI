import React from 'react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-3xl font-heading font-bold text-white">Zij.AI</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Building the future of technology on the foundation of trust, fairness, and responsible innovation.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Platform In Deployment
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
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/features" className="hover:text-white transition-colors">Platform Features</Link></li>
              <li><Link href="/technology" className="hover:text-white transition-colors">Technology Standards</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-col gap-1">
            <span>© {new Date().getFullYear()} Zij Platform Inc™. All rights reserved.</span>
            <span>A Division of <strong>The Muslim Company</strong> — A Prophetic Model Business Group.</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Founded by <strong>Shariful Islam</strong></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
