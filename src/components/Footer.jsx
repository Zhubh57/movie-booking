import { Link } from 'react-router-dom';
import { Film, Mail, Phone, MapPin, Globe, MessageCircle, Camera, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { isDark } = useTheme();

  return (
    <footer className={`relative mt-20 ${isDark ? 'bg-dark-surface border-t border-dark-border' : 'bg-gray-50 border-t border-gray-200'}`}>
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-[Outfit]">
                <span className="text-gradient">Cine</span>
                <span className={isDark ? 'text-white' : 'text-gray-900'}>Book</span>
              </span>
            </Link>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
              Your ultimate destination for booking movie tickets. Experience cinema like never before with seamless booking and the best seats in town.
            </p>
            <div className="flex gap-3">
              {[Globe, MessageCircle, Camera, Play].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    isDark
                      ? 'bg-white/5 text-dark-muted hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/25'
                      : 'bg-gray-100 text-gray-500 hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/25'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {['Now Showing', 'Coming Soon', 'Offers', 'Gift Cards', 'Cinemas'].map(link => (
                <li key={link}>
                  <a href="#" className={`text-sm transition-colors hover:text-primary ${isDark ? 'text-dark-muted' : 'text-gray-500 hover:text-gray-900'}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Help & Support
            </h3>
            <ul className="space-y-3">
              {['About Us', 'Terms & Conditions', 'Privacy Policy', 'FAQ', 'Feedback'].map(link => (
                <li key={link}>
                  <a href="#" className={`text-sm transition-colors hover:text-primary ${isDark ? 'text-dark-muted' : 'text-gray-500 hover:text-gray-900'}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className={`w-4 h-4 ${isDark ? 'text-primary' : 'text-primary'}`} />
                <span className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>support@cinebook.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className={`w-4 h-4 ${isDark ? 'text-primary' : 'text-primary'}`} />
                <span className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>+91 1800-123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className={`w-4 h-4 mt-0.5 ${isDark ? 'text-primary' : 'text-primary'}`} />
                <span className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>123 Cinema Street, Bangalore, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`mt-12 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-4 ${isDark ? 'border-dark-border' : 'border-gray-200'}`}>
          <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-400'}`}>
            © 2026 CineBook. All rights reserved.
          </p>
          <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-400'}`}>
            Made with ❤️ for movie lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
