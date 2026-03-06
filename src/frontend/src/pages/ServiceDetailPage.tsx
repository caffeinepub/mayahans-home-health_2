import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { STATIC_SERVICES } from "@/data/services";
import { useGetApprovedProfessionals } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

export default function ServiceDetailPage() {
  // Extract id from window.location.pathname e.g. /services/3
  const pathParts =
    typeof window !== "undefined" ? window.location.pathname.split("/") : [];
  const id = pathParts[pathParts.length - 1];
  const serviceId = Number(id);
  const service = STATIC_SERVICES.find((s) => s.id === serviceId);
  const { data: professionals } = useGetApprovedProfessionals();

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-20 text-center">
          <h1 className="text-2xl font-display font-bold mb-4">
            Service Not Found
          </h1>
          <Button asChild>
            <Link to="/services">Back to Services</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = service.icon;
  const relatedProfessionals =
    professionals?.filter(
      (p) =>
        p.specialization
          .toLowerCase()
          .includes(service.category.toLowerCase()) ||
        p.specialization
          .toLowerCase()
          .includes(service.name.toLowerCase().split(" ")[0]),
    ) || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="gradient-teal py-14 md:py-20">
          <div className="container">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Services
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-5"
            >
              <div
                className={`flex-shrink-0 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg`}
              >
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <Badge className="mb-2 bg-white/20 text-white border-white/30">
                  {service.category}
                </Badge>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                  {service.name}
                </h1>
                <p className="text-white/80 text-lg">{service.description}</p>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-xl font-display font-bold mb-3">
                  About This Service
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {service.longDescription}
                </p>
              </motion.div>

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-display font-bold mb-4">
                  Key Benefits
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.benefits.map((benefit, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg border border-border/50"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Available Professionals */}
              {relatedProfessionals.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-xl font-display font-bold mb-4">
                    Available Professionals
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedProfessionals.slice(0, 4).map((pro) => (
                      <Card
                        key={pro.id.toString()}
                        className="border-border/60"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="h-10 w-10 rounded-full gradient-teal flex items-center justify-center text-white font-bold text-sm">
                              {pro.name[0]}
                            </div>
                            <div>
                              <p className="font-semibold text-sm">
                                {pro.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {pro.specialization}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                            <MapPin className="h-3 w-3" />
                            {pro.city}
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className="h-3 w-3 text-gold fill-gold"
                                />
                              ))}
                            </div>
                            <span className="text-sm font-semibold text-primary">
                              ₹{Number(pro.feeINR).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-5"
            >
              {/* Pricing Card */}
              <Card className="border-primary/30 card-shadow-lg">
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-1">
                    Starting from
                  </p>
                  <p className="text-3xl font-display font-bold text-primary mb-1">
                    ₹{service.baseFeeINR.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-muted-foreground mb-5">
                    per session / visit
                  </p>

                  <Button
                    asChild
                    className="w-full gradient-teal text-white border-0 shadow-teal mb-3"
                    size="lg"
                  >
                    <Link to="/book">
                      Book This Service <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    No advance payment required
                  </p>
                </CardContent>
              </Card>

              {/* Contact */}
              <Card className="border-border/60">
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-3 text-sm">
                    Need Help Deciding?
                  </h3>
                  <a
                    href="tel:8171516377"
                    className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    <Phone className="h-4 w-4" />
                    8171516377
                  </a>
                  <p className="text-xs text-muted-foreground mt-2">
                    Our care coordinators are available 24/7
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
