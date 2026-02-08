import React from 'react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

/**
 * Footer - Footer component with social links and copyright
 * Provides quick access to important contact information
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-canvas border-t border-ink/10 text-ink py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">Abubakir</h3>
            <p className="text-ink/60">
              Frontend Developer | React | Tailwind | Modern Web
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-ink/60">
              <li>
                <a
                  href="/#home"
                  className="hover:text-accent transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/projects"
                  className="hover:text-accent transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="/skills"
                  className="hover:text-accent transition-colors"
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-accent transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">
              Connect
            </h4>
            <div className="flex space-x-4">
              <a
                href="mailto:hayotovabubakir@gmail.com"
                className="text-ink/60 hover:text-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/abubakir-hayotov-858a84366/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/60 hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/HayotovAbubakir"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/60 hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://t.me/abucha_o8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/60 hover:text-accent transition-colors"
                aria-label="Telegram"
              >
                <Send size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="text-center text-gray-400">
            <p>
              © {currentYear} Hayotov Abubakir. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
