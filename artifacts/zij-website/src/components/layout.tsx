import React from 'react';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { Breadcrumbs } from './breadcrumbs';
import { ScrollToTop } from './scroll-to-top';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30 selection:text-white">
      <ScrollToTop />
      <Navbar />
      <Breadcrumbs />
      <main className="flex-1 flex flex-col relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
