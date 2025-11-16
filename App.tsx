import React, { useState, useEffect } from 'react';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import DiscoverPage from './pages/DiscoverPage';
import UploadPage from './pages/UploadPage';
import InboxPage from './pages/InboxPage';
import ProfilePage from './pages/ProfilePage';
import MonetizationPage from './pages/MonetizationPage';
import UserManagementPage from './pages/UserManagementPage';
import MtnDepositPage from './pages/MtnDepositPage';
import CustomDomainPage from './pages/CustomDomainPage';
import LandingPage from './pages/LandingPage';
import AuthModal from './components/GoogleSignInModal';
import type { Page, User } from './types';

const App: React.FC = () => {
  const hasProfileInUrl = new URLSearchParams(window.location.search).has('profile');

  const [activePage, setActivePage] = useState<Page>(hasProfileInUrl ? 'Profile' : 'Home');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showLandingPage, setShowLandingPage] = useState(!hasProfileInUrl);

  useEffect(() => {
    if (hasProfileInUrl) {
      // Clean up the URL so that reloading the page doesn't always land on profile
      // and navigation feels natural.
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [hasProfileInUrl]);


  const handleLogin = () => {
    setIsAuthModalOpen(true);
  };

  const handleEnterApp = () => {
    if (user) {
      setShowLandingPage(false);
    } else {
      handleLogin();
    }
  };
  
  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setIsAuthModalOpen(false);
    setShowLandingPage(false);
    // Navigate to profile after login
    setActivePage('Profile');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <HomePage />;
      case 'Discover':
        return <DiscoverPage />;
      case 'Upload':
        return <UploadPage />;
      case 'Inbox':
        return <InboxPage user={user} onLogin={handleLogin} />;
      case 'Profile':
        return <ProfilePage user={user} onLogin={handleLogin} onUpdateUser={handleUpdateUser} setActivePage={setActivePage} />;
      case 'Monetization':
        return <MonetizationPage setActivePage={setActivePage} />;
      case 'UserManagement':
        return <UserManagementPage setActivePage={setActivePage} />;
      case 'MtnDeposit':
        return <MtnDepositPage setActivePage={setActivePage} />;
      case 'CustomDomain':
        return <CustomDomainPage setActivePage={setActivePage} />;
      default:
        return <HomePage />;
    }
  };

  const isBottomNavVisible = ['Home', 'Discover', 'Upload', 'Inbox', 'Profile'].includes(activePage);

  return (
    <>
      {showLandingPage ? (
        <LandingPage onEnterApp={handleEnterApp} />
      ) : (
        <div className="bg-black text-white h-screen w-screen overflow-hidden flex flex-col font-sans">
          <main className="flex-1 relative">
            {renderPage()}
          </main>
          {isBottomNavVisible && <BottomNav activePage={activePage} setActivePage={setActivePage} />}
        </div>
      )}
      {isAuthModalOpen && (
        <AuthModal 
          onClose={() => setIsAuthModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
};

export default App;