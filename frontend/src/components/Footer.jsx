import React from 'react';
import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#151515] border-t border-[#d987ff]/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <img 
              src="https://customer-assets.emergentagent.com/job_109cc42f-4003-4bc7-84cf-90055b007f77/artifacts/z1qdnejj_LOGO.jpg" 
              alt="AMStudios Logo" 
              className="h-20 object-contain mb-4"
            />
            <p className="text-[#aaa] text-sm">
              Creating premium edits in every niche
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#portfolio" className="nav-link text-[#aaa] hover:text-[#ffd1e7]">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="nav-link text-[#aaa] hover:text-[#ffd1e7]">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="nav-link text-[#aaa] hover:text-[#ffd1e7]">
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="nav-link text-[#aaa] hover:text-[#ffd1e7]"
                >
                  Upwork Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f] border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-[#aaa] hover:text-[#d987ff]" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f] border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-[#aaa] hover:text-[#d987ff]" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f] border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-[#aaa] hover:text-[#d987ff]" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a0b1f] border border-[#d987ff]/20 hover:border-[#d987ff] flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-[#aaa] hover:text-[#d987ff]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#d987ff]/10 text-center">
          <p className="text-[#717171] text-sm">
            © {currentYear} AMStudios. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
