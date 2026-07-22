import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <AlertCircle className="w-16 h-16 text-destructive mb-6" />
      <h1 className="text-4xl font-bold font-heading mb-4 text-white">404 - Page Not Found</h1>
      <p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link href="/" className="glow-effect px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all">
        Return Home
      </Link>
    </div>
  );
}
