import Link from "next/link";
import { Instagram } from "lucide-react";
import LoginButton from "../auth/LoginButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-display text-3xl font-bold text-primary tracking-wider">
              THE MAYA VASTRA
            </span>
          </Link>
          <Link href="https://instagram.com/themayavastra" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
            <Instagram className="h-5 w-5" />
            themayavastra
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <LoginButton />
        </div>
      </div>
    </header>
  );
}
