import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { COMPANY_NAME, NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      // Navbar background transparency logic
      setIsScrolled(window.scrollY > 20);

      // Active Section Detection Logic
      // We check which section is currently most visible in the viewport
      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the section top is near the viewport top (adjusted for navbar height)
          // or if the section covers a significant portion of the screen
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveHash(`#${sectionId}`);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu

    const targetId = href.substring(1);
    const element = document.getElementById(targetId);

    if (element) {
      // Native smooth scroll using the scroll-padding-top from CSS
      // We update the URL hash manually if needed, or just scroll
      // Using window.scrollTo allows us to control behavior if CSS fails, 
      // but here we rely on the CSS scroll-padding-top for the offset calculation
      
      // Calculate position manually to be safe across browsers
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      setActiveHash(href);
    }
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-mjm-dark/95 backdrop-blur-sm shadow-lg py-3' : 'bg-mjm-dark/30 backdrop-blur-sm py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-mjm-orange rounded-sm flex items-center justify-center font-bold text-mjm-dark text-xl transition-transform group-hover:scale-110">
            M
          </div>
          <span className="text-xl md:text-2xl font-heading font-bold text-white">
            {COMPANY_NAME}
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`font-medium transition-all duration-300 relative py-1 ${
                activeHash === item.href 
                  ? 'text-mjm-orange' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-mjm-orange transform origin-left transition-transform duration-300 ${
                activeHash === item.href ? 'scale-x-100' : 'scale-x-0'
              }`}></span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="bg-mjm-orange hover:bg-mjm-yellow text-mjm-dark font-bold py-2 px-6 rounded-sm transition-transform hover:scale-105 flex items-center gap-2"
          >
            <Phone size={18} />
            Hubungi Kami
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white hover:text-mjm-orange transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-mjm-dark border-t border-gray-800 absolute w-full left-0 top-full shadow-xl">
          <div className="flex flex-col p-6 space-y-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`font-medium text-lg block border-b border-gray-800 pb-2 ${
                  activeHash === item.href ? 'text-mjm-orange pl-2' : 'text-gray-300 hover:text-white'
                }`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="bg-mjm-orange text-mjm-dark font-bold py-3 px-4 rounded-sm text-center block mt-4"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;