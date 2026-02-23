import React from 'react';
import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#d987ff]/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#d987ff] to-[#ff84e4] bg-clip-text text-transparent mb-4">
              Mustafa Mehmood
            </h3>
            <p className="text-[#ddd] text-sm drop-shadow-md">
              Creating premium edits that go viral
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 drop-shadow-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#portfolio" className="nav-link text-[#ddd] hover:text-[#ffd1e7]">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="nav-link text-[#ddd] hover:text-[#ffd1e7]">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="nav-link text-[#ddd] hover:text-[#ffd1e7]">
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="nav-link text-[#ddd] hover:text-[#ffd1e7]"
                >
                  Upwork Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4 drop-shadow-lg">Connect</h3>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f]/80 backdrop-blur-sm border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-[#ddd] hover:text-[#d987ff]" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f]/80 backdrop-blur-sm border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-[#ddd] hover:text-[#d987ff]" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f]/80 backdrop-blur-sm border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-[#ddd] hover:text-[#d987ff]" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f]/80 backdrop-blur-sm border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-[#ddd] hover:text-[#d987ff]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#d987ff]/10 text-center">
          <p className="text-[#bbb] text-sm drop-shadow-md">
            © {currentYear} Mustafa Mehmood. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
