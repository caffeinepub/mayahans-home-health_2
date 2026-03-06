import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CITIES, STATIC_SERVICES } from "@/data/services";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useRegisterProfessional } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  IndianRupee,
  Loader2,
  Lock,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function RegisterProfessionalPage() {
  const { identity, login } = useInternetIdentity();
  const registerProfessional = useRegisterProfessional();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    city: "",
    qualifications: "",
    experience: "",
    contactPhone: "",
    feeINR: "",
    bio: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.specialization || !form.city || !form.feeINR) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      await registerProfessional.mutateAsync({
        name: form.name,
        specialization: form.specialization,
        city: form.city,
        qualifications: form.qualifications,
        experience: form.experience,
        contactPhone: form.contactPhone,
        feeINR: BigInt(form.feeINR),
        bio: form.bio,
      });
      setSubmitted(true);
      toast.success("Registration submitted successfully!");
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  };

  if (!identity) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="container max-w-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-teal text-white mb-6 shadow-teal">
              <Lock className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-display font-bold mb-3">
              Login Required
            </h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to register as a professional.
            </p>
            <Button
              onClick={login}
              size="lg"
              className="gradient-teal text-white border-0 shadow-teal"
            >
              Sign In <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="container max-w-md text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              data-ocid="professional.success_state"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-3">
                Application Submitted!
              </h2>
              <p className="text-muted-foreground mb-6">
                Thank you for registering with MAYAHANS. Our team will review
                your application and contact you within 2-3 business days.
              </p>
              <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
                Pending Review
              </Badge>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="gradient-teal py-12 md:py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                Join Our Team
              </Badge>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
                Register as a Professional
              </h1>
              <p className="text-white/80 max-w-xl">
                Join MAYAHANS as a verified healthcare professional and serve
                patients across India from the comfort of their homes.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="border-border/60">
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="pro-name">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="pro-name"
                          data-ocid="professional.name_input"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, name: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>
                          Specialization{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={form.specialization}
                          onValueChange={(v) =>
                            setForm((p) => ({ ...p, specialization: v }))
                          }
                        >
                          <SelectTrigger data-ocid="professional.specialization_select">
                            <SelectValue placeholder="Select specialization..." />
                          </SelectTrigger>
                          <SelectContent>
                            {STATIC_SERVICES.map((s) => (
                              <SelectItem key={s.id} value={s.name}>
                                {s.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>
                          City <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={form.city}
                          onValueChange={(v) =>
                            setForm((p) => ({ ...p, city: v }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select city..." />
                          </SelectTrigger>
                          <SelectContent>
                            {CITIES.map((city) => (
                              <SelectItem key={city} value={city}>
                                {city}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pro-phone">Contact Phone</Label>
                        <Input
                          id="pro-phone"
                          placeholder="10-digit phone number"
                          value={form.contactPhone}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              contactPhone: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="qualifications">Qualifications</Label>
                        <Input
                          id="qualifications"
                          placeholder="e.g. MBBS, BPT, RN/GNM"
                          value={form.qualifications}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              qualifications: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="experience">Experience</Label>
                        <Input
                          id="experience"
                          placeholder="e.g. 5 years in physiotherapy"
                          value={form.experience}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              experience: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fee">
                        Consultation Fee (₹){" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="fee"
                          type="number"
                          className="pl-9"
                          placeholder="e.g. 800"
                          value={form.feeINR}
                          min="0"
                          onChange={(e) =>
                            setForm((p) => ({ ...p, feeINR: e.target.value }))
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio / About You</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell patients about your expertise, approach, and experience..."
                        rows={4}
                        value={form.bio}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, bio: e.target.value }))
                        }
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      data-ocid="professional.submit_button"
                      disabled={registerProfessional.isPending}
                      className="w-full gradient-teal text-white border-0 shadow-teal"
                    >
                      {registerProfessional.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          Submit Application{" "}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar benefits */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-primary/30 card-shadow bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <h3 className="font-display font-semibold">
                      Why Join MAYAHANS?
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      "Flexible working hours",
                      "Competitive earnings",
                      "Pan-India reach",
                      "Patient management tools",
                      "Verified professional badge",
                      "24/7 support team",
                      "Regular training sessions",
                    ].map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
