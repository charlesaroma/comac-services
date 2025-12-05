import React from 'react';
import { Briefcase, MapPin, Mail, Phone, ArrowUpRight, Linkedin, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button'; // Assuming Button is available via shadcn/ui setup

// Updated Quick Links based on the screenshot
const primaryLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'FAQs', href: '/faqs' },
];

// Updated Service Links based on the screenshot
const serviceLinks = [
  { name: 'Procurement & Supply Chain Consultancy', href: '/services/procurement' },
  { name: 'Architectural & Environmental Design', href: '/services/architectural' },
  { name: 'Real Estate & Property Management', href: '/services/real-estate' },
  { name: 'Taxation & Financial Management', href: '/services/taxation' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white border-t border-indigo-700/50">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-16 border-b border-gray-700 pb-12">

          {/* Column 1: Logo and Contact Information (Wide Column) */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            {/* Logo area */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <span className="text-3xl font-bold tracking-tight text-indigo-400">
                Comac Services
              </span>
            </div>

            {/* Address */}
            <div className="space-y-3 pt-6 text-gray-400 text-base">
              <p>
                Plot 1186, Ggaba Road <br />
                Bemas Complex, Opp. Jack & Jill P/S – <br />
                Kabalagala.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-2 text-sm">
              <a href="mailto:info@comacservices.com" className="flex items-center space-x-3 text-gray-400 hover:text-indigo-400 transition-colors">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>info@comacservices.com</span>
              </a>
              <a href="tel:+256772441503" className="flex items-center space-x-3 text-gray-400 hover:text-indigo-400 transition-colors">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>+256 772 441503</span>
              </a>
              <a href="tel:+256776502350" className="flex items-center space-x-3 text-gray-400 hover:text-indigo-400 transition-colors">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>+256 776 502350</span>
              </a>
            </div>

            {/* Contact Button */}
            <div className="pt-6">
              <Button
                asChild
                className="bg-indigo-600 text-white hover:bg-indigo-700 font-bold rounded-lg px-6 py-6 transition-transform duration-200 hover:scale-[1.02] shadow-md shadow-indigo-500/30"
              >
                <a href="/contact">
                  Contact Us
                  <ArrowUpRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-indigo-400">SERVICES</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-indigo-400">QUICK LINKS</h4>
            <ul className="space-y-3">
              {primaryLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright and Socials */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p className="mb-4 md:mb-0">
            &copy; 2025 – COMAC SERVICES LIMITED. ALL RIGHTS RESERVED
          </p>
          <div className="flex space-x-4">
            <a href="#" aria-label="LinkedIn" className="hover:text-indigo-400 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-indigo-400 transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}