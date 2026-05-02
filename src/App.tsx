import { useEffect, useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { UserDashboard } from "./components/UserDashboard";
import { RecommendationsPage } from "./components/RecommendationsPage";
import { HistoryPage } from "./components/HistoryPage";
import { LecturerDashboard } from "./components/LecturerDashboard";
import { HealthAIAssistant } from "./components/HealthAIAssistant";
import { Button } from "./components/ui/button";
import {
  Heart,
  Home,
  TrendingUp,
  Lightbulb,
  Settings,
  LogOut,
  Users,
  HeartPulse,
} from "lucide-react";
import { useAuth } from "./context/AuthContext";

type UserPage = "dashboard" | "history" | "recommendations" | "settings" | "ai-assistant";
type LecturerPage = "overview" | "students" | "groups" | "ai-analysis";

export default function App() {
  const [currentPage, setCurrentPage] = useState<UserPage>("dashboard");
  const [lecturerPage, setLecturerPage] = useState<LecturerPage>("overview");
  const { user, logout, loading } = useAuth();

  useEffect(() => {
    if (!user) {
      setCurrentPage("dashboard");
      setLecturerPage("overview");
    }
  }, [user]);

  const handleNavigate = (page: UserPage) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <LoginPage
        onAuthenticated={() => {
          setCurrentPage("dashboard");
        }}
      />
    );
  }

  const displayName =
    user.name || user.email.split("@")[0] || "User";
  const userRole = user.role;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2 md:gap-3 shrink-0">
              <HeartPulse className="w-6 h-6 md:w-8 md:h-8 text-[#4FC3F7]" />
              <div>
                <h2 className="text-lg md:text-xl font-bold text-[#4FC3F7] leading-tight">Medisight</h2>
                <p className="text-[10px] md:text-xs text-gray-500">
                  {userRole === "lecturer"
                    ? "Lecturer Portal"
                    : "User Portal"}
                </p>
              </div>
            </div>

            {/* Navigation for Users */}
            {userRole === "user" && (
              <nav className="hidden md:flex items-center gap-2">
                <Button
                  variant={currentPage === "dashboard" ? "default" : "ghost"}
                  onClick={() => setCurrentPage("dashboard")}
                  className={`transition-all duration-200 ${
                    currentPage === "dashboard"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={currentPage === "dashboard" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Button
                  variant={
                    currentPage === "recommendations" ? "default" : "ghost"
                  }
                  onClick={() => setCurrentPage("recommendations")}
                  className={`transition-all duration-200 ${
                    currentPage === "recommendations"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={currentPage === "recommendations" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Recommendations
                </Button>
                <Button
                  variant={
                    currentPage === "ai-assistant" ? "default" : "ghost"
                  }
                  onClick={() => setCurrentPage("ai-assistant")}
                  className={`transition-all duration-200 ${
                    currentPage === "ai-assistant"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={currentPage === "ai-assistant" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <Heart className="w-4 h-4 mr-2" />
                  AI Assistant
                </Button>
                <Button
                  variant={currentPage === "history" ? "default" : "ghost"}
                  onClick={() => setCurrentPage("history")}
                  className={`transition-all duration-200 ${
                    currentPage === "history"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={currentPage === "history" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  My History
                </Button>
              </nav>
            )}

            {/* Navigation for Lecturers */}
            {userRole === "lecturer" && (
              <nav className="hidden md:flex items-center gap-2">
                <Button
                  variant={lecturerPage === "overview" ? "default" : "ghost"}
                  onClick={() => setLecturerPage("overview")}
                  className={`transition-all duration-200 ${
                    lecturerPage === "overview"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={lecturerPage === "overview" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <Home className="w-4 h-4 mr-2" />
                  Overview
                </Button>
                <Button
                  variant={lecturerPage === "students" ? "default" : "ghost"}
                  onClick={() => setLecturerPage("students")}
                  className={`transition-all duration-200 ${
                    lecturerPage === "students"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={lecturerPage === "students" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Students
                </Button>
                <Button
                  variant={lecturerPage === "groups" ? "default" : "ghost"}
                  onClick={() => setLecturerPage("groups")}
                  className={`transition-all duration-200 ${
                    lecturerPage === "groups"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={lecturerPage === "groups" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Groups
                </Button>
                <Button
                  variant={lecturerPage === "ai-analysis" ? "default" : "ghost"}
                  onClick={() => setLecturerPage("ai-analysis")}
                  className={`transition-all duration-200 ${
                    lecturerPage === "ai-analysis"
                      ? "text-white shadow-md hover:opacity-90"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  style={lecturerPage === "ai-analysis" ? { backgroundColor: '#4FC3F7' } : {}}
                >
                  <Heart className="w-4 h-4 mr-2" />
                  AI Analysis
                </Button>
              </nav>
            )}

            {/* Logout */}
            <Button
              variant="outline"
              onClick={() => {
                // Clear session-specific health data on logout
                localStorage.removeItem('medisight_form_data');
                localStorage.removeItem('medisight_activity_logs');
                localStorage.removeItem('medisight_metrics');
                logout();
                setCurrentPage("dashboard");
              }}
              className="text-gray-600 hover:text-red-600 hover:border-red-600 px-3 sm:px-4"
            >
              <LogOut className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>

          {/* Mobile Navigation for Users */}
          {userRole === "user" && (
            <nav className="md:hidden grid grid-cols-2 gap-2 mt-4 pb-2">
              <Button
                variant={currentPage === "dashboard" ? "default" : "ghost"}
                onClick={() => setCurrentPage("dashboard")}
                className={`justify-start transition-all duration-200 ${
                  currentPage === "dashboard"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <Home className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">Dashboard</span>
              </Button>
              <Button
                variant={
                  currentPage === "recommendations" ? "default" : "ghost"
                }
                onClick={() => setCurrentPage("recommendations")}
                className={`justify-start transition-all duration-200 ${
                  currentPage === "recommendations"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <Lightbulb className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">Tips</span>
              </Button>
              <Button
                variant={
                  currentPage === "ai-assistant" ? "default" : "ghost"
                }
                onClick={() => setCurrentPage("ai-assistant")}
                className={`justify-start transition-all duration-200 ${
                  currentPage === "ai-assistant"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <Heart className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">AI Assistant</span>
              </Button>
              <Button
                variant={currentPage === "history" ? "default" : "ghost"}
                onClick={() => setCurrentPage("history")}
                className={`justify-start transition-all duration-200 ${
                  currentPage === "history"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <TrendingUp className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">History</span>
              </Button>
            </nav>
          )}

          {/* Mobile Navigation for Lecturers */}
          {userRole === "lecturer" && (
            <nav className="md:hidden grid grid-cols-2 gap-2 mt-4 pb-2">
              <Button
                variant={lecturerPage === "overview" ? "default" : "ghost"}
                onClick={() => setLecturerPage("overview")}
                className={`justify-start transition-all duration-200 ${
                  lecturerPage === "overview"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <Home className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">Overview</span>
              </Button>
              <Button
                variant={lecturerPage === "students" ? "default" : "ghost"}
                onClick={() => setLecturerPage("students")}
                className={`justify-start transition-all duration-200 ${
                  lecturerPage === "students"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <TrendingUp className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">Students</span>
              </Button>
              <Button
                variant={lecturerPage === "groups" ? "default" : "ghost"}
                onClick={() => setLecturerPage("groups")}
                className={`justify-start transition-all duration-200 ${
                  lecturerPage === "groups"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <Users className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">Groups</span>
              </Button>
              <Button
                variant={lecturerPage === "ai-analysis" ? "default" : "ghost"}
                onClick={() => setLecturerPage("ai-analysis")}
                className={`justify-start transition-all duration-200 ${
                  lecturerPage === "ai-analysis"
                    ? "bg-[#4FC3F7] text-white shadow-md"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
                size="sm"
              >
                <Heart className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate">AI Analysis</span>
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {userRole === "lecturer" ? (
          <LecturerDashboard activeTab={lecturerPage} onTabChange={setLecturerPage} />
        ) : (
          <div key={currentPage} className="page-transition">
            {currentPage === "dashboard" && (
              <UserDashboard userName={displayName} onNavigate={handleNavigate} />
            )}
            {currentPage === "history" && (
              <HistoryPage onNavigate={handleNavigate} />
            )}
            {currentPage === "recommendations" && (
              <RecommendationsPage onNavigate={handleNavigate} />
            )}
            {currentPage === "ai-assistant" && (
              <HealthAIAssistant onNavigate={handleNavigate} />
            )}
            {currentPage === "settings" && (
              <div className="max-w-2xl mx-auto p-4 md:p-8">
                <Card className="shadow-lg border-0 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-[#4FC3F7]" />
                      Account Settings
                    </CardTitle>
                    <CardDescription>
                      Manage your profile information and account preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</p>
                        <p className="text-lg font-semibold text-gray-900">{user.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Email Address</p>
                        <p className="text-lg font-semibold text-gray-900">{user.email}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Account Role</p>
                        <Badge variant="outline" className="capitalize">
                          {user.role}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="pt-6 border-t border-gray-100">
                      <p className="text-sm text-gray-500">
                        Additional settings like password changes and notification preferences will be available in the next update.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-center text-sm text-gray-600">
          <p>© 2025 Medisight - A Web-Based Health and Lifestyle Tracking System</p>
        </div>
      </footer>
    </div>
  );
}
