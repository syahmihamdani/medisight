import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Mail, Lock, UserCircle, AlertCircle, CheckCircle, HeartPulse, ArrowLeft, ShieldCheck, KeyRound } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";

interface LoginPageProps {
  onAuthenticated?: () => void;
}

type PageView = "login" | "register" | "forgot-verify" | "forgot-reset";

export function LoginPage({ onAuthenticated }: LoginPageProps) {
  const [view, setView] = useState<PageView>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "lecturer">("user");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { login } = useAuth();

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotName, setForgotName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    try {
      setLoading(true);
      if (view === "register") {
        await api.register({ name, email, password, role });
        setSuccessMessage("Account created! You can now log in.");
        setView("login");
        setPassword("");
      } else {
        const response = await api.login(email, password);
        login({ token: response.token, user: response.user });
        onAuthenticated?.();
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyIdentity = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    try {
      setLoading(true);
      await api.verifyIdentity(forgotEmail, forgotName);
      setView("forgot-reset");
      setSuccessMessage("Identity verified! Set your new password.");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Verification failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      await api.resetPassword(forgotEmail, forgotName, newPassword);
      setSuccessMessage("Password reset successfully! You can now log in with your new password.");
      setView("login");
      setForgotEmail("");
      setForgotName("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Password reset failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const goBackToLogin = () => {
    setView("login");
    setError("");
    setSuccessMessage("");
    setForgotEmail("");
    setForgotName("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const getTitle = () => {
    switch (view) {
      case "register": return "Create Account";
      case "forgot-verify": return "Forgot Password";
      case "forgot-reset": return "Reset Password";
      default: return "Welcome Back";
    }
  };

  const getDescription = () => {
    switch (view) {
      case "register": return "Start your health tracking journey";
      case "forgot-verify": return "Verify your identity to reset your password";
      case "forgot-reset": return "Enter your new password";
      default: return "Sign in to access your health dashboard";
    }
  };

  const renderForgotVerifyForm = () => (
    <form onSubmit={handleVerifyIdentity} className="space-y-5">
      {error && (
        <Alert className="bg-red-50 border-red-200 text-red-700">
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-700 flex gap-2 items-start">
        <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <span>Enter the email and full name you used when registering. We'll verify your identity before allowing a password reset.</span>
      </div>

      <div className="space-y-2">
        <Label htmlFor="forgot-email">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="forgot-email"
            type="email"
            placeholder="your.email@example.com"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            className="pl-10 h-11"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="forgot-name">Full Name</Label>
        <div className="relative">
          <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="forgot-name"
            type="text"
            placeholder="Enter your full name"
            value={forgotName}
            onChange={(e) => setForgotName(e.target.value)}
            className="pl-10 h-11"
            required
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
      >
        {loading ? "Verifying..." : "Verify Identity"}
      </Button>

      <Button
        type="button"
        variant="link"
        onClick={goBackToLogin}
        className="w-full text-sm text-gray-500"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Login
      </Button>
    </form>
  );

  const renderForgotResetForm = () => (
    <form onSubmit={handleResetPassword} className="space-y-5">
      {error && (
        <Alert className="bg-red-50 border-red-200 text-red-700">
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {successMessage && (
        <Alert className="bg-green-50 border-green-200 text-green-700">
          <CheckCircle className="w-4 h-4" />
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}

      <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-700 flex gap-2 items-start">
        <KeyRound className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <span>Identity verified for <strong>{forgotEmail}</strong>. Enter your new password below.</span>
      </div>

      <div className="space-y-2">
        <Label htmlFor="new-password">New Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="new-password"
            type="password"
            placeholder="Enter new password (min 6 characters)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="pl-10 h-11"
            required
            minLength={6}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="confirm-password"
            type="password"
            placeholder="Confirm your new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="pl-10 h-11"
            required
            minLength={6}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
      >
        {loading ? "Resetting..." : "Reset Password"}
      </Button>

      <Button
        type="button"
        variant="link"
        onClick={goBackToLogin}
        className="w-full text-sm text-gray-500"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Login
      </Button>
    </form>
  );

  const renderLoginRegisterForm = () => (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <Alert className="bg-red-50 border-red-200 text-red-700">
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {successMessage && (
        <Alert className="bg-green-50 border-green-200 text-green-700">
          <CheckCircle className="w-4 h-4" />
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}
      {view === "register" && (
        <>
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10 h-11"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select
              value={role}
              onValueChange={(value: "user" | "lecturer") => setRole(value)}
            >
              <SelectTrigger id="role" className="h-11">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="lecturer">Lecturer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </>
      )}

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-11"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 h-11"
            required
          />
        </div>
      </div>  

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
      >
        {loading ? "Please wait..." : view === "register" ? "Register" : "Login"}
      </Button>

      {view === "login" && (
        <Button
          type="button"
          variant="link"
          onClick={() => {
            setView("forgot-verify");
            setError("");
            setSuccessMessage("");
          }}
          className="w-full text-sm text-[#4FC3F7]"
        >
          Forgot Password?
        </Button>
      )}

      <div className="text-center pt-4 border-t">
        <span className="text-sm text-gray-600">
          {view === "register" ? "Already have an account?" : "Don't have an account?"}
        </span>
        <Button
          type="button"
          variant="link"
          onClick={() => {
            setView(view === "register" ? "login" : "register");
            setError("");
            setSuccessMessage("");
          }}
          className="text-[#4FC3F7] ml-1"
        >
          {view === "register" ? "Login" : "Register"}
        </Button>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#4FC3F7] to-[#A5D6A7] p-12 flex-col justify-center items-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 border-2 border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 border-2 border-white rounded-full"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <HeartPulse className="w-24 h-24 mx-auto mb-6 text-white" />
          <h1 className="text-5xl mb-4">Medisight</h1>
          <p className="text-xl mb-8 opacity-90">Your Health, Tracked & Analyzed</p>
          <div className="space-y-4 text-left max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
              <div>
                <h3 className="text-lg mb-1">Track Your Health</h3>
                <p className="text-sm opacity-80">Monitor BMI, BMR, and daily calorie needs</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
              <div>
                <h3 className="text-lg mb-1">View Trends</h3>
                <p className="text-sm opacity-80">See your health metrics over time</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
              <div>
                <h3 className="text-lg mb-1">Get Recommendations</h3>
                <p className="text-sm opacity-80">Receive personalized health advice</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <Card className="w-full max-w-md border-0 shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 lg:hidden">
              <HeartPulse className="w-16 h-16 mx-auto mb-2 text-[#4FC3F7]" />
              <h2 className="text-3xl text-[#4FC3F7]">Medisight</h2>
            </div>
            <CardTitle className="text-2xl">
              {getTitle()}
            </CardTitle>
            <CardDescription>
              {getDescription()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {view === "forgot-verify" && renderForgotVerifyForm()}
            {view === "forgot-reset" && renderForgotResetForm()}
            {(view === "login" || view === "register") && renderLoginRegisterForm()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

