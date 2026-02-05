import React from 'react';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { contactData } from '../data/mockData';
import EditableText from './EditableText';

const Contact = () => {
  const handleUpworkClick = () => {
    window.open(contactData.upworkUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-24 bg-[#0f0715] relative overflow-hidden scroll-animate">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 parallax" data-speed="0.2">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#d987ff] rounded-full mix-blend-screen filter blur-[150px] animate-glow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ff84e4] rounded-full mix-blend-screen filter blur-[150px] animate-glow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA card */}
          <div className="relative group scroll-animate-scale">
            <div className="p-12 md:p-16 rounded-2xl bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border-2 border-[#d987ff]/30 text-center">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d987ff]/20 border border-[#d987ff]/50 mb-8">
                <div className="w-2 h-2 rounded-full bg-[#d987ff] animate-pulse"></div>
                <EditableText 
                  contentKey="contact.availability" 
                  defaultValue="Taking New Clients"
                  as="span"
                  className="text-[#ffd1e7] text-sm font-medium uppercase tracking-wider"
                />
              </div>

              {/* Heading */}
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                <EditableText 
                  contentKey="contact.headline" 
                  defaultValue="Ready to Go Viral?"
                  as="span"
                />
              </h2>

              {/* Description */}
              <p className="body-large text-[#aaa] mb-10 max-w-2xl mx-auto">
                <EditableText 
                  contentKey="contact.description" 
                  defaultValue="Let's create content that doesn't just get views—it gets results. Whether you need viral reels, engaging podcasts, or YouTube videos that convert, I'm here to make it happen."
                  as="span"
                  multiline
                />
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a 
                  href="https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button large bg-[#d987ff] border-[#d987ff] hover:bg-[#c576ea] hover:border-[#c576ea] group/btn"
                >
                  Hire Me on Upwork
                  <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </a>
                <a 
                  href="mailto:ayesha.mehmood2515@gmail.com"
                  className="cta-button large group/btn"
                >
                  Send Email
                  <Mail className="ml-2 h-4 w-4" />
                </a>
              </div>

              {/* Upwork link */}
              <div className="mt-8 pt-8 border-t border-[#d987ff]/20">
                <p className="text-[#aaa] text-sm mb-2">View my full profile:</p>
                <a 
                  href={contactData.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d987ff] hover:text-[#ffd1e7] transition-colors inline-flex items-center gap-2 font-mono text-sm"
                >
                  upwork.com/freelancers/~013ce3bb4f3ee67df6
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#d987ff] to-[#ff84e4] opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
