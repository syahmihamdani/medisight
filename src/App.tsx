import { useEffect, useState } from "react";
import { SplashScreen as NativeSplashScreen } from "@capacitor/splash-screen";
import { SplashScreen } from "./components/SplashScreen";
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
  Menu,
  X,
  Globe,
} from "lucide-react";
import { useAuth } from "./context/AuthContext";
import { useLanguage } from "./i18n";

type UserPage = "dashboard" | "history" | "recommendations" | "settings" | "ai-assistant";
type LecturerPage = "overview" | "students" | "groups" | "ai-analysis";

export default function App() {
  const [currentPage, setCurrentPage] = useState<UserPage>("dashboard");
  const [lecturerPage, setLecturerPage] = useState<LecturerPage>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const { user, logout, loading } = useAuth();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    // Hide native splash screen immediately when React loads
    NativeSplashScreen.hide().catch(() => {});

    // Show full custom React splash screen for 1.8 seconds for a smooth branded entrance
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!user) {
      setCurrentPage("dashboard");
      setLecturerPage("overview");
    }
  }, [user]);

  const handleNavigate = (page: UserPage) => {
    setCurrentPage(page);
  };

  const toggleLang = () => setLang(lang === "en" ? "id" : "en");

  if (loading || showSplash) {
    return <SplashScreen />;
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
                <h2 className="text-lg md:text-xl font-bold text-[#4FC3F7] leading-tight">Physimetric</h2>
                <p className="text-[10px] md:text-xs text-gray-500">
                  {userRole === "lecturer"
                    ? t("nav.lecturerPortal")
                    : t("nav.userPortal")}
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
                  {t("nav.dashboard")}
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
                  {t("nav.recommendations")}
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
                  {t("nav.aiAssistant")}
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
                  {t("nav.history")}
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
                  {t("nav.overview")}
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
                  {t("nav.students")}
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
                  {t("nav.groups")}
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
                  {t("nav.aiAnalysis")}
                </Button>
              </nav>
            )}

            <div className="flex items-center gap-2">
              {/* Language Toggle (desktop) */}
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLang}
                className="hidden md:flex items-center gap-1.5 text-gray-600 hover:text-[#4FC3F7] hover:border-[#4FC3F7] px-3 h-9"
                title="Switch language"
              >
                <Globe className="w-4 h-4" />
                <span className="text-xs font-bold">{lang === "en" ? "ID" : "EN"}</span>
              </Button>

              {/* Logout (desktop) */}
              <Button
                variant="outline"
                onClick={() => {
                  localStorage.removeItem('physimetric_form_data');
                  localStorage.removeItem('physimetric_activity_logs');
                  localStorage.removeItem('physimetric_metrics');
                  localStorage.removeItem('medisight_form_data');
                  localStorage.removeItem('medisight_activity_logs');
                  localStorage.removeItem('medisight_metrics');
                  logout();
                  setCurrentPage("dashboard");
                }}
                className="hidden md:flex text-gray-600 hover:text-red-600 hover:border-red-600 px-3 sm:px-4"
              >
                <LogOut className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">{t("nav.logout")}</span>
              </Button>

              {/* Hamburger button (mobile only) */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-gray-600 p-2"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-100 mt-3 pt-3 pb-2 animate-in slide-in-from-top-2 duration-200">
              {userRole === "user" && (
                <nav className="flex flex-col gap-1">
                  <Button
                    variant={currentPage === "dashboard" ? "default" : "ghost"}
                    onClick={() => { setCurrentPage("dashboard"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      currentPage === "dashboard"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <Home className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.dashboard")}
                  </Button>
                  <Button
                    variant={currentPage === "recommendations" ? "default" : "ghost"}
                    onClick={() => { setCurrentPage("recommendations"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      currentPage === "recommendations"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <Lightbulb className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.recommendations")}
                  </Button>
                  <Button
                    variant={currentPage === "ai-assistant" ? "default" : "ghost"}
                    onClick={() => { setCurrentPage("ai-assistant"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      currentPage === "ai-assistant"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <Heart className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.aiAssistant")}
                  </Button>
                  <Button
                    variant={currentPage === "history" ? "default" : "ghost"}
                    onClick={() => { setCurrentPage("history"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      currentPage === "history"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <TrendingUp className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.history")}
                  </Button>
                </nav>
              )}

              {userRole === "lecturer" && (
                <nav className="flex flex-col gap-1">
                  <Button
                    variant={lecturerPage === "overview" ? "default" : "ghost"}
                    onClick={() => { setLecturerPage("overview"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      lecturerPage === "overview"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <Home className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.overview")}
                  </Button>
                  <Button
                    variant={lecturerPage === "students" ? "default" : "ghost"}
                    onClick={() => { setLecturerPage("students"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      lecturerPage === "students"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <TrendingUp className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.students")}
                  </Button>
                  <Button
                    variant={lecturerPage === "groups" ? "default" : "ghost"}
                    onClick={() => { setLecturerPage("groups"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      lecturerPage === "groups"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <Users className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.groups")}
                  </Button>
                  <Button
                    variant={lecturerPage === "ai-analysis" ? "default" : "ghost"}
                    onClick={() => { setLecturerPage("ai-analysis"); setMobileMenuOpen(false); }}
                    className={`justify-start transition-all duration-200 ${
                      lecturerPage === "ai-analysis"
                        ? "bg-[#4FC3F7] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    size="sm"
                  >
                    <Heart className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t("nav.aiAnalysis")}
                  </Button>
                </nav>
              )}

              {/* Mobile language + logout */}
              <div className="border-t border-gray-100 mt-2 pt-2 space-y-1">
                <Button
                  variant="ghost"
                  onClick={toggleLang}
                  className="w-full justify-start text-gray-600 hover:text-[#4FC3F7] hover:bg-[#4FC3F7]/10"
                  size="sm"
                >
                  <Globe className="w-4 h-4 mr-2 flex-shrink-0" />
                  {lang === "en" ? "Bahasa Indonesia" : "English"}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    localStorage.removeItem('physimetric_form_data');
                    localStorage.removeItem('physimetric_activity_logs');
                    localStorage.removeItem('physimetric_metrics');
                    localStorage.removeItem('medisight_form_data');
                    localStorage.removeItem('medisight_activity_logs');
                    localStorage.removeItem('medisight_metrics');
                    logout();
                    setCurrentPage("dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
                  size="sm"
                >
                  <LogOut className="w-4 h-4 mr-2 flex-shrink-0" />
                  {t("nav.logout")}
                </Button>
              </div>
            </div>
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
                      {t("settings.title")}
                    </CardTitle>
                    <CardDescription>
                      {t("settings.subtitle")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{t("settings.fullName")}</p>
                        <p className="text-lg font-semibold text-gray-900">{user.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{t("settings.emailAddress")}</p>
                        <p className="text-lg font-semibold text-gray-900">{user.email}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{t("settings.accountRole")}</p>
                        <Badge variant="outline" className="capitalize">
                          {user.role}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="pt-6 border-t border-gray-100">
                      <p className="text-sm text-gray-500">
                        {t("settings.futureSettings")}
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
          <p>{t("footer.copyright")}</p>
        </div>
      </footer>
    </div>
  );
}
