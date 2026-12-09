import { useState, useEffect, useRef } from "react";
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
import { Mail, Lock, UserCircle, AlertCircle, CheckCircle, HeartPulse, ArrowLeft, ShieldCheck, KeyRound, Globe } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../i18n";

interface LoginPageProps {
  onAuthenticated?: () => void;
}

type PageView = "login" | "register" | "forgot-verify" | "forgot-reset" | "verify-otp";

export function LoginPage({ onAuthenticated }: LoginPageProps) {
  const [view, setView] = useState<PageView>(() => {
    // Show register first for new visitors, login for returning users
    return localStorage.getItem("physimetric_has_account") || localStorage.getItem("medisight_has_account") ? "login" : "register";
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "lecturer">("user");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { login } = useAuth();
  const { lang, setLang, t } = useLanguage();

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotName, setForgotName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // OTP verification state
  const [otpEmail, setOtpEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    try {
      setLoading(true);
      if (view === "register") {
        const response = await api.register({ name, email, password, role });
        if (response.requiresVerification) {
          setOtpEmail(response.email || email);
          setView("verify-otp");
          setResendCooldown(60);
          setSuccessMessage(t("login.otpSentTo") + " " + (response.email || email));
        } else {
          setSuccessMessage("Account created! You can now log in.");
          setView("login");
        }
        setPassword("");
      } else {
        const response = await api.login(email, password);
        localStorage.setItem("physimetric_has_account", "true");
        login({ token: response.token, user: response.user });
        onAuthenticated?.();
      }
    } catch (err: any) {
      if (err instanceof Error) {
        // Check if login failed due to unverified email
        const message = err.message;
        if (message.includes("not verified") || message.includes("requiresVerification")) {
          setOtpEmail(email);
          setView("verify-otp");
          setResendCooldown(0);
          setError("");
          return;
        }
        setError(message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    const otp = otpDigits.join("");
    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    try {
      setLoading(true);
      await api.verifyOtp(otpEmail, otp);
      localStorage.setItem("physimetric_has_account", "true");
      setSuccessMessage("Email verified successfully! You can now log in.");
      setView("login");
      setOtpDigits(["", "", "", "", "", ""]);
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

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setError("");
    setSuccessMessage("");

    try {
      setLoading(true);
      await api.resendOtp(otpEmail);
      setSuccessMessage(t("login.otpSentTo") + " " + otpEmail);
      setResendCooldown(60);
      setOtpDigits(["", "", "", "", "", ""]);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to resend code. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only digits
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1); // Take only last character
    setOtpDigits(newDigits);

    // Auto-advance to next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pastedData.length === 0) return;
    const newDigits = [...otpDigits];
    for (let i = 0; i < pastedData.length && i < 6; i++) {
      newDigits[i] = pastedData[i];
    }
    setOtpDigits(newDigits);
    const focusIndex = Math.min(pastedData.length, 5);
    otpInputRefs.current[focusIndex]?.focus();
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
    setOtpDigits(["", "", "", "", "", ""]);
  };

  const getTitle = () => {
    switch (view) {
      case "register": return t("login.createAccount");
      case "forgot-verify": return t("login.forgotPassword");
      case "forgot-reset": return t("login.resetPassword");
      case "verify-otp": return t("login.verifyEmail");
      default: return t("login.welcomeBack");
    }
  };

  const getDescription = () => {
    switch (view) {
      case "register": return t("login.registerDesc");
      case "forgot-verify": return t("login.forgotVerifyDesc");
      case "forgot-reset": return t("login.forgotResetDesc");
      case "verify-otp": return t("login.otpDesc");
      default: return t("login.signInDesc");
    }
  };

  const renderOtpForm = () => (
    <form onSubmit={handleVerifyOtpSubmit} className="space-y-5">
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

      <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-700 flex gap-2 items-start">
        <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <span>
          {t("login.otpSentTo")} <strong>{otpEmail}</strong>. {t("login.otpEnterBelow")}
        </span>
      </div>

      <div className="space-y-2">
        <Label>{t("login.verificationCode")}</Label>
        <div className="flex gap-2 justify-center" onPaste={handleOtpPaste}>
          {otpDigits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { otpInputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(i, e.target.value)}
              onKeyDown={(e) => handleOtpKeyDown(i, e)}
              className="w-12 h-14 text-center text-xl font-semibold border-2 border-gray-200 rounded-lg focus:border-[#4FC3F7] focus:ring-2 focus:ring-[#4FC3F7]/20 outline-none transition-all"
              autoFocus={i === 0}
            />
          ))}
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading || otpDigits.join("").length !== 6}
        className="w-full h-11 bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
      >
        {loading ? t("login.verifying") : t("login.verifyEmailBtn")}
      </Button>

      <div className="text-center">
        <p className="text-sm text-gray-500 mb-2">{t("login.didntReceiveCode")}</p>
        <Button
          type="button"
          variant="link"
          onClick={handleResendOtp}
          disabled={resendCooldown > 0 || loading}
          className="text-sm text-[#4FC3F7]"
        >
          {resendCooldown > 0
            ? t("login.resendCodeCountdown", { seconds: resendCooldown })
            : t("login.resendCode")}
        </Button>
      </div>

      <Button
        type="button"
        variant="link"
        onClick={goBackToLogin}
        className="w-full text-sm text-gray-500"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        {t("login.backToLogin")}
      </Button>
    </form>
  );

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
        <span>{t("login.identityHint")}</span>
      </div>

      <div className="space-y-2">
        <Label htmlFor="forgot-email">{t("login.email")}</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="forgot-email"
            type="email"
            placeholder={t("login.emailPlaceholder")}
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            className="pl-10 h-11"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="forgot-name">{t("login.fullName")}</Label>
        <div className="relative">
          <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="forgot-name"
            type="text"
            placeholder={t("login.namePlaceholder")}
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
        {loading ? t("login.verifying") : t("login.verifyIdentity")}
      </Button>

      <Button
        type="button"
        variant="link"
        onClick={goBackToLogin}
        className="w-full text-sm text-gray-500"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        {t("login.backToLogin")}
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
        <span>{t("login.identityVerifiedFor")} <strong>{forgotEmail}</strong>. {t("login.enterNewPasswordBelow")}</span>
      </div>

      <div className="space-y-2">
        <Label htmlFor="new-password">{t("login.newPassword")}</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="new-password"
            type="password"
            placeholder={t("login.newPasswordPlaceholder")}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="pl-10 h-11"
            required
            minLength={6}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirm-password">{t("login.confirmPassword")}</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="confirm-password"
            type="password"
            placeholder={t("login.confirmPasswordPlaceholder")}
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
        {loading ? t("login.resetting") : t("login.resetPasswordBtn")}
      </Button>

      <Button
        type="button"
        variant="link"
        onClick={goBackToLogin}
        className="w-full text-sm text-gray-500"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        {t("login.backToLogin")}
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
            <Label htmlFor="name">{t("login.fullName")}</Label>
            <div className="relative">
              <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="name"
                type="text"
                placeholder={t("login.namePlaceholder")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10 h-11"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">{t("login.role")}</Label>
            <Select
              value={role}
              onValueChange={(value: "user" | "lecturer") => setRole(value)}
            >
              <SelectTrigger id="role" className="h-11">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">{t("login.roleUser")}</SelectItem>
                <SelectItem value="lecturer">{t("login.roleLecturer")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </>
      )}

      <div className="space-y-2">
        <Label htmlFor="email">{t("login.email")}</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="email"
            type="email"
            placeholder={t("login.emailPlaceholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-11"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">{t("login.password")}</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            id="password"
            type="password"
            placeholder={t("login.passwordPlaceholder")}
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
        {loading ? t("login.pleaseWait") : view === "register" ? t("login.register") : t("login.login")}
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
          {t("login.forgotPasswordLink")}
        </Button>
      )}

      <div className="text-center pt-4 border-t">
        <span className="text-sm text-gray-600">
          {view === "register" ? t("login.alreadyHaveAccount") : t("login.dontHaveAccount")}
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
          {view === "register" ? t("login.login") : t("login.register")}
        </Button>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex relative">
      {/* Language switcher button floating top-right */}
      <div className="absolute top-4 right-4 z-20">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setLang(lang === "en" ? "id" : "en")}
          className="bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-white text-gray-700 gap-1.5 shadow-sm"
        >
          <Globe className="w-4 h-4 text-[#4FC3F7]" />
          <span className="text-xs font-bold">{lang === "en" ? "ID" : "EN"}</span>
        </Button>
      </div>

      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#4FC3F7] to-[#A5D6A7] p-12 flex-col justify-center items-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 border-2 border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 border-2 border-white rounded-full"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <HeartPulse className="w-24 h-24 mx-auto mb-6 text-white" />
          <h1 className="text-5xl mb-4">Physimetric</h1>
          <p className="text-xl mb-8 opacity-90">{t("login.tagline")}</p>
          <div className="space-y-4 text-left max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
              <div>
                <h3 className="text-lg mb-1">{t("login.trackHealth")}</h3>
                <p className="text-sm opacity-80">{t("login.trackHealthDesc")}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
              <div>
                <h3 className="text-lg mb-1">{t("login.viewTrends")}</h3>
                <p className="text-sm opacity-80">{t("login.viewTrendsDesc")}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">✓</div>
              <div>
                <h3 className="text-lg mb-1">{t("login.getRecommendations")}</h3>
                <p className="text-sm opacity-80">{t("login.getRecommendationsDesc")}</p>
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
              <h2 className="text-3xl text-[#4FC3F7]">Physimetric</h2>
            </div>
            <CardTitle className="text-2xl">
              {getTitle()}
            </CardTitle>
            <CardDescription>
              {getDescription()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {view === "verify-otp" && renderOtpForm()}
            {view === "forgot-verify" && renderForgotVerifyForm()}
            {view === "forgot-reset" && renderForgotResetForm()}
            {(view === "login" || view === "register") && renderLoginRegisterForm()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
