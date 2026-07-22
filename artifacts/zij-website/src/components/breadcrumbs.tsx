import React from 'react';
import { useLocation, Link } from 'wouter';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs() {
  const [location] = useLocation();
  
  if (location === '/') return null;

  const paths = location.split('/').filter(Boolean);

  return (
    <div className="bg-background border-b border-white/5 pt-28 pb-4">
      <div className="container mx-auto px-6 max-w-7xl">
        <nav aria-label="breadcrumb" className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-white flex items-center gap-1 transition-colors">
            <Home className="w-4 h-4" />
            <span className="sr-only">Home</span>
          </Link>
          
          {paths.map((path, index) => {
            const href = `/${paths.slice(0, index + 1).join('/')}`;
            const isLast = index === paths.length - 1;
            const title = path.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

            return (
              <div key={path} className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 opacity-50" />
                {isLast ? (
                  <span className="text-white font-medium" aria-current="page">
                    {title}
                  </span>
                ) : (
                  <Link href={href} className="hover:text-white transition-colors">
                    {title}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
