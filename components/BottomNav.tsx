
import React from 'react';
import type { Page } from '../types';
import { HomeIcon, DiscoverIcon, InboxIcon, ProfileIcon, PlusIcon } from './Icons';

interface BottomNavProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: Page;
  Icon: React.FC<{ className?: string }>;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, Icon, isActive, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center justify-center w-full">
    <Icon className={`h-6 w-6 mb-1 ${isActive ? 'text-white' : 'text-gray-400'}`} />
    <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-gray-400'}`}>{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activePage, setActivePage }) => {
  return (
    <nav className="bg-black border-t border-gray-800 flex items-center justify-around h-16 w-full z-20">
      <NavItem
        label="Home"
        Icon={HomeIcon}
        isActive={activePage === 'Home'}
        onClick={() => setActivePage('Home')}
      />
      <NavItem
        label="Discover"
        Icon={DiscoverIcon}
        isActive={activePage === 'Discover'}
        onClick={() => setActivePage('Discover')}
      />
      
      <button onClick={() => setActivePage('Upload')} className="bg-white rounded-lg w-12 h-8 flex items-center justify-center">
         <PlusIcon className="h-6 w-6 text-black" />
      </button>

      <NavItem
        label="Inbox"
        Icon={InboxIcon}
        isActive={activePage === 'Inbox'}
        onClick={() => setActivePage('Inbox')}
      />
      <NavItem
        label="Profile"
        Icon={ProfileIcon}
        isActive={activePage === 'Profile'}
        onClick={() => setActivePage('Profile')}
      />
    </nav>
  );
};

export default BottomNav;
