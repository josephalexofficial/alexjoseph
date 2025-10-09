import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolling, setIsScrolling] = useState(false);

  const navItems = [
    { name: 'Home', path: '#home' },
    { name: 'About', path: '#about' },
    { name: 'Skills', path: '#skills' },
    { name: 'Projects', path: '#projects' },
    { name: 'Contact', path: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);

      // Skip section detection if currently scrolling programmatically
      if (isScrolling) return;

      // Detect which section is currently in view
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100; // Increased offset for better detection

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolling]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`sticky w-full top-0 z-40 transition-all duration-300 ease-in-out ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-200/50' 
        : 'bg-primary/95 backdrop-blur-md shadow-lg border-b border-white/20'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className={`group flex items-center space-x-2 transition-all duration-300 ${
              scrolled ? 'text-gray-800' : 'text-white'
            }`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                scrolled 
                  ? 'bg-primary text-white shadow-lg' 
                  : 'bg-white/20 text-white backdrop-blur-sm'
              } group-hover:scale-110 group-hover:rotate-3`}>
                <span className="text-sm font-bold">AJ</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-black tracking-tight">Alex Joseph</span>
                <div className={`text-xs font-medium opacity-75 ${
                  scrolled ? 'text-primary' : 'text-blue-100'
                }`}>Developer</div>
              </div>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.path.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.path}
                    className={`group relative px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                      isActive
                        ? scrolled
                          ? 'bg-primary text-white shadow-lg'
                          : 'bg-white/20 text-white backdrop-blur-sm shadow-lg'
                        : scrolled
                          ? 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      const targetId = item.path.substring(1);
                      const targetElement = document.getElementById(targetId);
                      if (targetElement) {
                        setIsScrolling(true);
                        setActiveSection(targetId);
                        const offsetTop = targetElement.offsetTop - 48; // Account for navbar height (h-12 = 48px)
                        window.scrollTo({
                          top: offsetTop,
                          behavior: 'smooth'
                        });
                        // Reset scrolling state after smooth scroll completes
                        setTimeout(() => setIsScrolling(false), 1000);
                      }
                    }}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full ${
                        scrolled ? 'bg-primary' : 'bg-white'
                      }`}></div>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className={`relative p-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                scrolled 
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              } backdrop-blur-sm`}
              aria-expanded={isOpen}
            >
              <span className="sr-only">Toggle menu</span>
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${
                  scrolled ? 'bg-gray-700' : 'bg-white'
                } ${
                  isOpen ? 'rotate-45 translate-y-1.5' : ''
                }`}></span>
                <span className={`block h-0.5 w-6 rounded-full transition-all duration-300 mt-1 ${
                  scrolled ? 'bg-gray-700' : 'bg-white'
                } ${
                  isOpen ? 'opacity-0' : ''
                }`}></span>
                <span className={`block h-0.5 w-6 rounded-full transition-all duration-300 mt-1 ${
                  scrolled ? 'bg-gray-700' : 'bg-white'
                } ${
                  isOpen ? '-rotate-45 -translate-y-1.5' : ''
                }`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className={`px-4 pt-4 pb-6 space-y-2 ${
          scrolled 
            ? 'bg-white/98 backdrop-blur-xl border-t border-gray-200/50' 
            : 'bg-primary/98 backdrop-blur-xl border-t border-white/20'
        }`}>
          {navItems.map((item) => {
            const isActive = activeSection === item.path.substring(1);
            return (
              <a
                key={item.name}
                href={item.path}
                className={`group flex items-center px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                  isActive
                    ? scrolled
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white/20 text-white backdrop-blur-sm shadow-lg'
                    : scrolled
                      ? 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  const targetId = item.path.substring(1);
                  const targetElement = document.getElementById(targetId);
                  if (targetElement) {
                    setIsScrolling(true);
                    setActiveSection(targetId);
                    const offsetTop = targetElement.offsetTop - 48; // Account for navbar height (h-12 = 48px)
                    window.scrollTo({
                      top: offsetTop,
                      behavior: 'smooth'
                    });
                    // Reset scrolling state after smooth scroll completes
                    setTimeout(() => setIsScrolling(false), 1000);
                  }
                }}
              >
                <span>{item.name}</span>
                {isActive && (
                  <div className={`ml-auto w-2 h-2 rounded-full bg-white`}></div>
                )}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
