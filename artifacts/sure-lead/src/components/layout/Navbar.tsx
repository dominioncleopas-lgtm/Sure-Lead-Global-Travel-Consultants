import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-poppins font-bold text-xl text-primary">SURE LEAD GLOBAL</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About Us</Link>
          <Link href="/services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Services</Link>
          <Link href="/opportunities" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Opportunities</Link>
          <Link href="/success-stories" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Success Stories</Link>
          <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Blog</Link>
          <Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild className="hidden md:inline-flex bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Link href="/consultation">Book Consultation</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
