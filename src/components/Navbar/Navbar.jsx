import React, { useState, useEffect, useRef } from 'react';
import Logo from '../../asset/logo.jpeg'; // Ensure this path is correct based on your project structure

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuRef = useRef(null);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
  ];

  // Behavior: Scroll background transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Behavior: Click outside to close drawer
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Behavior: Active scroll tracking link spy
  useEffect(() => {
    const observers = [];
    
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = { rootMargin: '-30% 0px -60% 0px' };
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    return () => {
      observers.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div 
      ref={menuRef}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'pt-2' : 'pt-5'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 select-none">
        {/* Floating Container with transitions matching the color scheme */}
        <nav className={`transition-all duration-500 ease-in-out px-6 py-2 rounded-full flex items-center justify-between relative shadow-lg ${
          isScrolled 
            ? 'bg-[#6b4423]/90 backdrop-blur-2xl border border-white/10 shadow-2xl' 
            : 'bg-white/15 backdrop-blur-xl border border-white/20'
        }`}>
          
          {/* Logo Section pointing to your HomeBridge branding */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={(e) => handleScrollToSection(e, 'home')}>
            <div className="h-10 w-14 relative flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
              {/* Replace 'logo.png' with your actual image path assets */}
              <img 
                src={Logo} 
                alt="HomeBridge Logo" 
                className="h-full w-full object-contain"
              />
            </div>
            <span className={`font-bold text-lg tracking-wide transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-[#6b4423]'}`}>
              Home<span className={isScrolled ? 'text-orange-200' : 'text-orange-600'}>Bridge</span>
            </span>
          </div>

          {/* Animated Hamburger Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden focus:outline-none transition-colors duration-300 z-50 p-2 ${isScrolled ? 'text-white' : 'text-[#6b4423]'}`}
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between relative">
              <span className={`w-full h-0.5 rounded-full transition-all duration-300 origin-left ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'} ${isOpen ? 'rotate-45 translate-x-1' : ''}`} />
              <span className={`w-full h-0.5 rounded-full transition-all duration-300 ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'} ${isOpen ? 'opacity-0 scale-0' : ''}`} />
              <span className={`w-full h-0.5 rounded-full transition-all duration-300 origin-left ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'} ${isOpen ? '-rotate-45 translate-x-1' : ''}`} />
            </div>
          </button>

          {/* Smooth Sliding Mobile/Desktop Links Dropdown Drawer */}
          <div className={`
            ${isOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-6 opacity-0 pointer-events-none md:pointer-events-auto md:translate-y-0 md:opacity-100'} 
            md:flex flex-col md:flex-row items-center gap-6 md:gap-8 
            absolute md:static top-16 left-0 w-full md:w-auto 
            p-6 md:p-0 rounded-2xl md:rounded-none shadow-2xl md:shadow-none 
            transition-all duration-500 ease-out z-40
            ${isOpen ? 'bg-[#6b4423] border border-white/10' : 'bg-transparent'}
          `}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a 
                  key={item.id}
                  href={`#${item.id}`} 
                  onClick={(e) => handleScrollToSection(e, item.id)}
                  className={`text-sm font-semibold transition-all relative py-1.5 duration-300 tracking-wide ${
                    isScrolled
                      ? isActive ? 'text-white' : 'text-stone-300 hover:text-white'
                      : isActive ? 'text-[#6b4423]' : 'text-stone-600 hover:text-[#6b4423]'
                  } ${isOpen ? '!text-white hover:text-orange-200' : ''}`}
                >
                  {item.label}
                  {/* Sliding Underline Animation */}
                  <span className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ease-out hidden md:block ${
                    isActive ? 'w-full' : 'w-0'
                  } ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'}`} />
                </a>
              );
            })}
            
            {/* Themed Accent Color Call to Action Button */}
            <a 
              href="#get-started" 
              onClick={(e) => handleScrollToSection(e, 'get-started')}
              className={`font-semibold px-6 py-2.5 rounded-full text-sm transform active:scale-95 transition-all duration-300 text-center w-full md:w-auto shadow-md ${
                isScrolled
                  ? 'bg-white text-[#6b4423] hover:bg-orange-50 shadow-[0_4px_15px_rgba(255,255,255,0.1)]'
                  : 'bg-[#6b4423] text-white hover:bg-[#523319] shadow-[0_4px_15px_rgba(107,68,35,0.3)]'
              }`}
            >
              Get Started
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
