import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Loader2, Lock, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function LoginPage() {
  const { login, identity, isLoggingIn, isLoginSuccess } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      void navigate({ to: "/" });
    }
  }, [identity, navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-16">
        <div className="container max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-border/60 card-shadow-lg overflow-hidden">
              <div className="gradient-teal h-2" />
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-teal text-white mb-4 shadow-teal">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <h1 className="text-2xl font-display font-bold text-foreground mb-2">
                    Welcome to MAYAHANS
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    Sign in to book services, track your care, and manage
                    appointments.
                  </p>
                </div>

                {isLoginSuccess ? (
                  <div className="text-center py-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-3">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <p className="font-medium text-foreground">
                      Logged in successfully!
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Redirecting you...
                    </p>
                  </div>
                ) : (
                  <>
                    <Button
                      onClick={login}
                      disabled={isLoggingIn}
                      size="lg"
                      className="w-full gradient-teal text-white border-0 shadow-teal mb-4"
                    >
                      {isLoggingIn ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Authenticating...
                        </>
                      ) : (
                        <>
                          <Lock className="mr-2 h-5 w-5" />
                          Sign in Securely{" "}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>

                    <div className="space-y-3 mt-6 pt-6 border-t border-border">
                      {[
                        "Secure blockchain-based authentication",
                        "No passwords needed",
                        "Your data is always private",
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
