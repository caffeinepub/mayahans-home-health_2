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
import { useSubmitFranchiseEnquiry } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Globe,
  Headphones,
  Loader2,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const benefits = [
  {
    icon: TrendingUp,
    title: "Growing Healthcare Market",
    desc: "₹8 lakh crore Indian healthcare industry with massive home care growth.",
  },
  {
    icon: ShieldCheck,
    title: "Proven Business Model",
    desc: "Tested and validated operations with ongoing support from MAYAHANS HQ.",
  },
  {
    icon: Banknote,
    title: "Quick ROI",
    desc: "Asset-light model with quick return on investment within 12-18 months.",
  },
  {
    icon: Users,
    title: "Training & Onboarding",
    desc: "Comprehensive training for you and your team on systems and processes.",
  },
  {
    icon: Globe,
    title: "Brand Recognition",
    desc: "Leverage the trusted MAYAHANS brand with All India visibility.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    desc: "Dedicated franchise support team for operations, marketing, and growth.",
  },
];

const investmentOptions = [
  "Under ₹5 Lakhs",
  "₹5-10 Lakhs",
  "₹10-25 Lakhs",
  "₹25-50 Lakhs",
  "Above ₹50 Lakhs",
];

export default function FranchisePage() {
  const submitEnquiry = useSubmitFranchiseEnquiry();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    city: "",
    investmentCapacity: "",
    contactPhone: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.city || !form.contactPhone || !form.email) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      await submitEnquiry.mutateAsync(form);
      setSubmitted(true);
      toast.success("Enquiry submitted! We'll contact you soon.");
    } catch {
      toast.error("Submission failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="gradient-teal py-14 md:py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl"
            >
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                Franchise Opportunity
              </Badge>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Own a MAYAHANS Franchise
              </h1>
              <p className="text-white/80 text-lg leading-relaxed">
                Join India's fastest-growing home healthcare network. Be part of
                the healthcare revolution and build a profitable, meaningful
                business.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Benefits */}
        <section className="container py-14 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Why Choose MAYAHANS Franchise?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A proven business model in the booming healthcare sector with full
              support from our experienced team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="h-full border-border/60 hover:border-primary/30 hover:card-shadow transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl gradient-teal text-white mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display font-semibold mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {benefit.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="gradient-teal rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white mb-14">
            {[
              { val: "15+", label: "Cities Active" },
              { val: "500+", label: "Professionals" },
              { val: "10K+", label: "Happy Patients" },
              { val: "98%", label: "Satisfaction" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-display font-bold">
                  {stat.val}
                </div>
                <div className="text-sm text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Enquiry Form */}
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl font-display font-bold mb-2">
                Apply for Franchise
              </h2>
              <p className="text-muted-foreground">
                Fill in your details and our franchise team will get in touch.
              </p>
            </motion.div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                data-ocid="franchise.success_state"
                className="text-center py-12"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">
                  Enquiry Submitted!
                </h3>
                <p className="text-muted-foreground">
                  Our franchise team will contact you within 48 hours.
                </p>
              </motion.div>
            ) : (
              <Card className="border-border/60">
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="f-name">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="f-name"
                          data-ocid="franchise.name_input"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, name: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="f-city">
                          City <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="f-city"
                          placeholder="Your city"
                          value={form.city}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, city: e.target.value }))
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="f-phone">
                          Phone <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="f-phone"
                          placeholder="10-digit mobile"
                          value={form.contactPhone}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              contactPhone: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="f-email">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="f-email"
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, email: e.target.value }))
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Investment Capacity</Label>
                      <Select
                        value={form.investmentCapacity}
                        onValueChange={(v) =>
                          setForm((p) => ({ ...p, investmentCapacity: v }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select investment range..." />
                        </SelectTrigger>
                        <SelectContent>
                          {investmentOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="f-message">Message</Label>
                      <Textarea
                        id="f-message"
                        placeholder="Tell us about yourself and your interest in the MAYAHANS franchise..."
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, message: e.target.value }))
                        }
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      data-ocid="franchise.submit_button"
                      disabled={submitEnquiry.isPending}
                      className="w-full gradient-teal text-white border-0 shadow-teal"
                    >
                      {submitEnquiry.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Franchise Enquiry{" "}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
