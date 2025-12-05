'use client';

import React, { useState } from 'react';
// Re-introducing 'next/link' as it is essential for Next.js performance
import Link from 'next/link';
import { Menu, X, Home, Info, Briefcase, Mail } from 'lucide-react';

// Add the Button component via shadcn-ui CLI:
// npx shadcn-ui@latest add button
import { Button } from '@/components/ui/button';

// Define the structure for our navigation links
interface NavLink {
  name: string;
  href: string;
  icon: React.ElementType; // Use lucide-react icons
}

const navLinks: NavLink[] = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'About', href: '/about', icon: Info },
  { name: 'Services', href: '/services', icon: Briefcase },
  { name: 'Contact', href: '/contact', icon: Mail },
];

/**
 * Renders the main responsive navigation bar for the application.
 * Uses shadcn/ui, lucide-react icons, and next/link for optimized navigation.
 */
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    // Navbar container with sticky positioning and subtle shadow
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/90">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo/Brand */}
        {/* Use Link component for brand logo */}
        <Link href="/" className="flex items-center space-x-2 transition-colors duration-200 hover:text-indigo-600">
          <Briefcase className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <span className="text-xl font-bold tracking-tight">
            Comac Services
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden space-x-1 lg:flex">
          {navLinks.map((link) => (
            <Button
              key={link.name}
              asChild // Important: Renders Link inside the Button for styling
              variant="ghost"
              className="text-base font-medium transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              {/* Use Link component for efficient navigation */}
              <Link href={link.href}>{link.name}</Link>
            </Button>
          ))}
        </nav>

        {/* Mobile Menu Button (Hamburger/Close Icon) */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </Button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100 border-t dark:border-gray-800' : 'max-h-0 opacity-0'
          }`}
      >
        <nav className="flex flex-col space-y-2 p-4">
          {navLinks.map((link) => (
            <Button
              key={link.name}
              asChild
              variant="ghost"
              className="w-full justify-start text-base font-medium transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
              onClick={() => setIsMenuOpen(false)} // Close menu on link click
            >
              {/* Use Link component for efficient navigation */}
              <Link href={link.href} className="flex items-center space-x-3">
                <link.icon className="h-5 w-5" />
                <span>{link.name}</span>
              </Link>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}