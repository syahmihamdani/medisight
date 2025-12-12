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
import { Mail, Lock, UserCircle, AlertCircle, CheckCircle } from "lucide-react";
import logoImage from "../../assets/logo.png";
import { Alert, AlertDescription } from "./ui/alert";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";

interface LoginPageProps {
  onAuthenticated?: () => void;
}

export function LoginPage({ onAuthenticated }: LoginPageProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "lecturer">("user");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    try {
      setLoading(true);
      if (isRegistering) {
        await api.register({ name, email, password, role });
        setSuccessMessage("Account created! You can now log in.");
        setIsRegistering(false);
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
          <img src={logoImage} alt="Medisight Logo" className="w-24 h-24 mx-auto mb-6" />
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

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <Card className="w-full max-w-md border-0 shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 lg:hidden">
              <img src={logoImage} alt="Medisight Logo" className="w-16 h-16 mx-auto mb-2" />
              <h2 className="text-3xl text-[#4FC3F7]">Medisight</h2>
            </div>
            <CardTitle className="text-2xl">
              {isRegistering ? "Create Account" : "Welcome Back"}
            </CardTitle>
            <CardDescription>
              {isRegistering
                ? "Start your health tracking journey"
                : "Sign in to access your health dashboard"}
            </CardDescription>
          </CardHeader>
          <CardContent>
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
              {isRegistering && (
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
                {loading ? "Please wait..." : isRegistering ? "Register" : "Login"}
              </Button>

              {!isRegistering && (
                <Button type="button" variant="link" className="w-full text-sm text-[#4FC3F7]">
                  Forgot Password?
                </Button>
              )}

              <div className="text-center pt-4 border-t">
                <span className="text-sm text-gray-600">
                  {isRegistering ? "Already have an account?" : "Don't have an account?"}
                </span>
                <Button
                  type="button"
                  variant="link"
                  onClick={() => setIsRegistering(!isRegistering)}
                  className="text-[#4FC3F7] ml-1"
                >
                  {isRegistering ? "Login" : "Register"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
