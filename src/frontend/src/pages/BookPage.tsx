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
import { useCreateBooking, useGetServices } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  IndianRupee,
  Loader2,
  Lock,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function BookPage() {
  const { identity, login } = useInternetIdentity();

  // Read ?service=X from query string
  const preselectedService =
    typeof window !== "undefined"
      ? (new URLSearchParams(window.location.search).get("service") ?? "")
      : "";

  const { data: backendServices } = useGetServices();
  const createBooking = useCreateBooking();

  const [step, setStep] = useState<"form" | "success">("form");
  const [selectedServiceId, setSelectedServiceId] =
    useState(preselectedService);
  const [form, setForm] = useState({
    clientName: "",
    clientPhone: "",
    clientCity: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  const services = backendServices?.length
    ? backendServices
    : STATIC_SERVICES.map((s) => ({
        id: BigInt(s.id),
        name: s.name,
        description: s.description,
        baseFeeINR: BigInt(s.baseFeeINR),
        category: s.category,
      }));

  const selectedService = services.find(
    (s) => s.id.toString() === selectedServiceId,
  );
  const staticService = STATIC_SERVICES.find(
    (s) => s.id === Number(selectedServiceId),
  );

  useEffect(() => {
    if (preselectedService) setSelectedServiceId(preselectedService);
  }, [preselectedService]);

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
              Please sign in to book a service. It's quick and secure.
            </p>
            <Button
              onClick={login}
              size="lg"
              className="gradient-teal text-white border-0 shadow-teal"
            >
              Sign In to Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="container max-w-md text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div
                data-ocid="booking.success_state"
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6"
              >
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-3">
                Booking Confirmed!
              </h2>
              <p className="text-muted-foreground mb-6">
                Your service has been booked successfully. Our team will contact
                you shortly to confirm the details.
              </p>
              <div className="flex gap-3 justify-center">
                <Button
                  asChild
                  className="gradient-teal text-white border-0 shadow-teal"
                >
                  <Link to="/my-bookings">View My Bookings</Link>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setStep("form");
                    setSelectedServiceId("");
                    setForm({
                      clientName: "",
                      clientPhone: "",
                      clientCity: "",
                      preferredDate: "",
                      preferredTime: "",
                      notes: "",
                    });
                  }}
                >
                  Book Another
                </Button>
              </div>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceId) {
      toast.error("Please select a service");
      return;
    }
    if (
      !form.clientName ||
      !form.clientPhone ||
      !form.clientCity ||
      !form.preferredDate ||
      !form.preferredTime
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      await createBooking.mutateAsync({
        serviceId: BigInt(selectedServiceId),
        clientName: form.clientName,
        clientPhone: form.clientPhone,
        clientCity: form.clientCity,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        notes: form.notes,
      });
      setStep("success");
      toast.success("Booking submitted successfully!");
    } catch {
      toast.error("Failed to submit booking. Please try again.");
    }
  };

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
                Book a Service
              </Badge>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
                Schedule Your Home Care
              </h1>
              <p className="text-white/80">
                Fill in the details below and we'll arrange the best care for
                you.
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
                    {/* Service Select */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="service-select"
                        className="text-sm font-medium"
                      >
                        Select Service{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={selectedServiceId}
                        onValueChange={setSelectedServiceId}
                      >
                        <SelectTrigger
                          id="service-select"
                          data-ocid="booking.service_select"
                          className="w-full"
                        >
                          <SelectValue placeholder="Choose a service..." />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem
                              key={service.id.toString()}
                              value={service.id.toString()}
                            >
                              {service.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Client Name */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="clientName"
                          className="text-sm font-medium"
                        >
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="clientName"
                          data-ocid="booking.name_input"
                          placeholder="Your full name"
                          value={form.clientName}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              clientName: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="clientPhone"
                          className="text-sm font-medium"
                        >
                          Phone Number{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="clientPhone"
                          data-ocid="booking.phone_input"
                          placeholder="10-digit mobile number"
                          value={form.clientPhone}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              clientPhone: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>
                    </div>

                    {/* City */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">
                        City <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={form.clientCity}
                        onValueChange={(v) =>
                          setForm((p) => ({ ...p, clientCity: v }))
                        }
                      >
                        <SelectTrigger data-ocid="booking.city_select">
                          <SelectValue placeholder="Select your city..." />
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Preferred Date */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="preferredDate"
                          className="text-sm font-medium"
                        >
                          Preferred Date{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                          <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="preferredDate"
                            data-ocid="booking.date_input"
                            type="date"
                            className="pl-9"
                            value={form.preferredDate}
                            min={new Date().toISOString().split("T")[0]}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                preferredDate: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                      </div>

                      {/* Preferred Time */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="preferredTime"
                          className="text-sm font-medium"
                        >
                          Preferred Time{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="preferredTime"
                            data-ocid="booking.time_input"
                            type="time"
                            className="pl-9"
                            value={form.preferredTime}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                preferredTime: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <Label htmlFor="notes" className="text-sm font-medium">
                        Additional Notes
                      </Label>
                      <Textarea
                        id="notes"
                        data-ocid="booking.notes_textarea"
                        placeholder="Any special requirements or health information..."
                        rows={3}
                        value={form.notes}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, notes: e.target.value }))
                        }
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      data-ocid="booking.submit_button"
                      disabled={createBooking.isPending}
                      className="w-full gradient-teal text-white border-0 shadow-teal"
                    >
                      {createBooking.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting Booking...
                        </>
                      ) : (
                        <>
                          Confirm Booking{" "}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              {selectedService ? (
                <Card className="border-primary/30 card-shadow">
                  <CardContent className="p-5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                      Selected Service
                    </p>
                    <h3 className="font-display font-bold text-foreground mb-3">
                      {selectedService.name}
                    </h3>
                    {staticService && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {staticService.description}
                      </p>
                    )}
                    <div className="flex items-center gap-1.5 text-xl font-bold text-primary">
                      <IndianRupee className="h-5 w-5" />
                      {Number(selectedService.baseFeeINR).toLocaleString(
                        "en-IN",
                      )}
                      <span className="text-sm font-normal text-muted-foreground">
                        /session
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-border/60">
                  <CardContent className="p-5 text-center text-muted-foreground text-sm">
                    Select a service to see pricing
                  </CardContent>
                </Card>
              )}

              <Card className="border-border/60 bg-muted/20">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-sm mb-3">How it works</h3>
                  <div className="space-y-3">
                    {[
                      "Fill the booking form",
                      "We'll call to confirm",
                      "Professional arrives at your home",
                      "Receive quality care",
                    ].map((s, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="h-5 w-5 rounded-full gradient-teal text-white text-xs flex items-center justify-center font-bold shrink-0">
                          {i + 1}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {s}
                        </span>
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
