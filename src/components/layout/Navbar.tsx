import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Cross, Tv, Calendar, Heart, MapPin, Users, HandHeart, BookOpen, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { path: '/live', label: 'Culte en direct', icon: Tv },
  { path: '/sermons', label: 'Sermons', icon: BookOpen },
  { path: '/schedule', label: 'Agenda', icon: Calendar },
  { path: '/prayer', label: 'Prière', icon: Heart },
  { path: '/join', label: 'Nous rejoindre', icon: MapPin },
  { path: '/about', label: 'À propos', icon: Users },
  { path: '/give', label: 'Donner', icon: HandHeart },
  { path: '/blog', label: 'Blog', icon: BookOpen },
  { path: '/contact', label: 'Contact', icon: Mail },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-soft-black shadow-lg py-3' : 'bg-soft-black/90 backdrop-blur-md py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <Cross className="w-8 h-8 text-gold transition-transform group-hover:scale-110" />
            <div>
              <h1 className="font-serif text-white font-bold leading-none tracking-wider text-lg sm:text-xl">
                CEME
              </h1>
              <span className="text-[10px] text-white/70 uppercase tracking-[0.2em] block mt-1">
                Mon Étendard
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-6">
            {navLinks.slice(0, 6).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold ${
                    isActive ? 'text-gold' : 'text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          
          <div className="hidden xl:flex items-center space-x-4">
            <Link to="/give" className="text-white hover:text-gold text-sm font-medium uppercase transition-colors">
              Donner
            </Link>
            <Link
              to="/live"
              className="bg-burgundy hover:bg-red-800 text-white px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_15px_rgba(123,29,29,0.5)] flex items-center space-x-2"
            >
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span>En Direct</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden text-white hover:text-gold p-2 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-soft-black border-t border-white/10"
          >
            <nav className="flex flex-col px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 text-lg font-medium transition-colors p-2 rounded-lg ${
                      isActive ? 'bg-white/10 text-gold' : 'text-white hover:bg-white/5 hover:text-gold'
                    }`
                  }
                >
                  <link.icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </NavLink>
              ))}
              <div className="pt-4 border-t border-white/10 mt-4">
                 <Link
                  to="/live"
                  className="bg-burgundy text-white px-6 py-3 rounded-full text-center font-bold uppercase tracking-wider w-full flex items-center justify-center space-x-2"
                >
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  <span>Culte En Direct</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
