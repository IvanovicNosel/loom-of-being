
import React from 'react';
import type { View } from '../App';
import { Compass, Flame, Droplet } from 'lucide-react';

interface FooterNavProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

const NavButton: React.FC<{
  view: View;
  activeView: View;
  onClick: (view: View) => void;
  children: React.ReactNode;
}> = ({ view, activeView, onClick, children }) => {
  const isActive = activeView === view;
  return (
    <button
      onClick={() => onClick(view)}
      className={`p-3 rounded-full transition-colors duration-300 ${
        isActive ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
};

const FooterNav: React.FC<FooterNavProps> = ({ activeView, onNavigate }) => {
  return (
    <footer className="w-full p-4 z-20 flex justify-center shrink-0">
      <div className="flex items-center gap-4 p-2 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
        <NavButton view="main" activeView={activeView} onClick={onNavigate}>
          <Compass size={22} />
        </NavButton>
        <NavButton view="journey" activeView={activeView} onClick={onNavigate}>
          <Flame size={22} />
        </NavButton>
        <NavButton view="well" activeView={activeView} onClick={onNavigate}>
          <Droplet size={22} />
        </NavButton>
      </div>
    </footer>
  );
};

export default FooterNav;
