
import React, { useState } from 'react';
import type { Page } from '../App';

interface HeaderProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const NavLink: React.FC<{
  page: Page;
  activePage: Page;
  setActivePage: (page: Page) => void;
  children: React.ReactNode;
  onClick?: () => void;
}> = ({ page, activePage, setActivePage, children, onClick }) => {
  const isActive = activePage === page;
  return (
    <button
      onClick={() => {
        setActivePage(page);
        if (onClick) onClick();
      }}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
        isActive
          ? 'text-white bg-accent'
          : 'text-text-secondary hover:text-white hover:bg-secondary'
      }`}
    >
      {children}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-primary/80 backdrop-blur-sm sticky top-0 z-50 border-b border-border-color">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <button onClick={() => setActivePage('home')} className="text-white font-bold text-xl">
              K. Anusha
            </button>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink page="home" activePage={activePage} setActivePage={setActivePage}>Home</NavLink>
              <NavLink page="about" activePage={activePage} setActivePage={setActivePage}>About</NavLink>
              <NavLink page="portfolio" activePage={activePage} setActivePage={setActivePage}>Portfolio</NavLink>
              <NavLink page="contact" activePage={activePage} setActivePage={setActivePage}>Contact</NavLink>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-white hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-white">
              <span className="sr-only">Open main menu</span>
              <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink page="home" activePage={activePage} setActivePage={setActivePage} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
            <NavLink page="about" activePage={activePage} setActivePage={setActivePage} onClick={() => setIsMenuOpen(false)}>About</NavLink>
            <NavLink page="portfolio" activePage={activePage} setActivePage={setActivePage} onClick={() => setIsMenuOpen(false)}>Portfolio</NavLink>
            <NavLink page="contact" activePage={activePage} setActivePage={setActivePage} onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
