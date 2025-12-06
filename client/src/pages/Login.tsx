import { useLocation } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Lock, UserPlus } from "lucide-react";

// Mock Login/Register Page
export default function Login() {
  const [_, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-200 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full max-w-md p-4"
      >
        <Card className="glass-panel border-none shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-6">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <Activity className="w-8 h-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-slate-800">DiaPredict AI</CardTitle>
              <CardDescription className="text-slate-600">
                Authorized Medical Personnel Only
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email-login">Medical ID / Email</Label>
                    <Input 
                      id="email-login" 
                      type="email" 
                      placeholder="doctor@hospital.com" 
                      defaultValue="demo@diapredict.ai"
                      className="h-11 bg-white/50"
                      data-testid="input-email-login"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-login">Password</Label>
                    <Input 
                      id="password-login" 
                      type="password" 
                      placeholder="••••••••" 
                      defaultValue="password"
                      className="h-11 bg-white/50"
                      data-testid="input-password-login"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-11 text-base font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                    disabled={isLoading}
                    data-testid="button-login"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <motion.span 
                          animate={{ rotate: 360 }} 
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        >
                          <Activity className="w-4 h-4" />
                        </motion.span>
                        Authenticating...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Lock className="w-4 h-4" /> Secure Login
                      </span>
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name-register">Full Name</Label>
                    <Input 
                      id="name-register" 
                      type="text" 
                      placeholder="Dr. Jane Doe" 
                      className="h-11 bg-white/50"
                      data-testid="input-name-register"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email-register">Medical ID / Email</Label>
                    <Input 
                      id="email-register" 
                      type="email" 
                      placeholder="doctor@hospital.com" 
                      className="h-11 bg-white/50"
                      data-testid="input-email-register"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-register">Password</Label>
                    <Input 
                      id="password-register" 
                      type="password" 
                      placeholder="Create a password" 
                      className="h-11 bg-white/50"
                      data-testid="input-password-register"
                      required
                    />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="confirm-password-register">Confirm Password</Label>
                    <Input 
                      id="confirm-password-register" 
                      type="password" 
                      placeholder="Confirm your password" 
                      className="h-11 bg-white/50"
                      data-testid="input-confirm-password-register"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-11 text-base font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all mt-2"
                    disabled={isLoading}
                    data-testid="button-register"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <motion.span 
                          animate={{ rotate: 360 }} 
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        >
                          <Activity className="w-4 h-4" />
                        </motion.span>
                        Creating Account...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <UserPlus className="w-4 h-4" /> Register Account
                      </span>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center text-xs text-slate-400">
              Protected by End-to-End Encryption • HIPAA Compliant
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}