import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { UserDashboard } from './components/UserDashboard';
import { RecommendationsPage } from './components/RecommendationsPage';
import { HistoryPage } from './components/HistoryPage';
import { LecturerDashboard } from './components/LecturerDashboard';
import { Button } from './components/ui/button';
import { Heart, Home, TrendingUp, Lightbulb, Settings, LogOut } from 'lucide-react';

type UserRole = 'user' | 'lecturer' | null;
type UserPage = 'dashboard' | 'history' | 'recommendations' | 'settings';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState('');
  const [currentPage, setCurrentPage] = useState<UserPage>('dashboard');

  const handleLogin = (role: UserRole, email: string) => {
    setUserRole(role);
    setUserName(email.split('@')[0] || 'User');
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserName('');
    setCurrentPage('dashboard');
  };

  const handleNavigate = (page: UserPage) => {
    setCurrentPage(page);
  };

  // Login page
  if (userRole === null) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Main app layout with navigation
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Heart className="w-7 h-7 text-[#4FC3F7]" />
              <div>
                <h2 className="text-xl text-[#4FC3F7]">MediSight</h2>
                <p className="text-xs text-gray-500">
                  {userRole === 'lecturer' ? 'Lecturer Portal' : 'User Portal'}
                </p>
              </div>
            </div>

            {/* Navigation for Users */}
            {userRole === 'user' && (
              <nav className="hidden md:flex items-center gap-2">
                <Button
                  variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                  onClick={() => handleNavigate('dashboard')}
                  className={currentPage === 'dashboard' ? 'bg-[#4FC3F7] text-white' : 'text-gray-600'}
                >
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Button
                  variant={currentPage === 'history' ? 'default' : 'ghost'}
                  onClick={() => handleNavigate('history')}
                  className={currentPage === 'history' ? 'bg-[#4FC3F7] text-white' : 'text-gray-600'}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  My History
                </Button>
                <Button
                  variant={currentPage === 'recommendations' ? 'default' : 'ghost'}
                  onClick={() => handleNavigate('recommendations')}
                  className={currentPage === 'recommendations' ? 'bg-[#4FC3F7] text-white' : 'text-gray-600'}
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Recommendations
                </Button>
              </nav>
            )}

            {/* Logout */}
            <Button
              variant="outline"
              onClick={handleLogout}
              className="text-gray-600 hover:text-red-600 hover:border-red-600"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          {/* Mobile Navigation for Users */}
          {userRole === 'user' && (
            <nav className="md:hidden flex items-center gap-2 mt-4 overflow-x-auto pb-2">
              <Button
                variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                onClick={() => handleNavigate('dashboard')}
                className={`flex-shrink-0 ${currentPage === 'dashboard' ? 'bg-[#4FC3F7] text-white' : 'text-gray-600'}`}
                size="sm"
              >
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <Button
                variant={currentPage === 'history' ? 'default' : 'ghost'}
                onClick={() => handleNavigate('history')}
                className={`flex-shrink-0 ${currentPage === 'history' ? 'bg-[#4FC3F7] text-white' : 'text-gray-600'}`}
                size="sm"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                History
              </Button>
              <Button
                variant={currentPage === 'recommendations' ? 'default' : 'ghost'}
                onClick={() => handleNavigate('recommendations')}
                className={`flex-shrink-0 ${currentPage === 'recommendations' ? 'bg-[#4FC3F7] text-white' : 'text-gray-600'}`}
                size="sm"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                Tips
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {userRole === 'lecturer' ? (
          <LecturerDashboard />
        ) : (
          <>
            {currentPage === 'dashboard' && (
              <UserDashboard userName={userName} onNavigate={handleNavigate} />
            )}
            {currentPage === 'history' && (
              <HistoryPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'recommendations' && (
              <RecommendationsPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'settings' && (
              <div className="p-8 text-center">
                <Settings className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h2>Settings</h2>
                <p className="text-gray-600 mt-2">Settings page coming soon...</p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-center text-sm text-gray-600">
          <p>© 2025 MediSight - A Web-Based Health and Lifestyle Tracking System</p>
          <p className="mt-2 text-xs">
            <span className="text-[#4FC3F7]">Frontend</span> • 
            <span className="text-[#A5D6A7] ml-2">Backend API</span> • 
            <span className="text-purple-500 ml-2">Database</span> • 
            <span className="text-orange-500 ml-2">AI Module</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
