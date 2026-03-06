import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { STATIC_SERVICES } from "@/data/services";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="gradient-teal py-14 md:py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                All Services
              </Badge>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Our Home Healthcare Services
              </h1>
              <p className="text-white/80 text-lg leading-relaxed">
                Professional medical care, wellness, and support services
                delivered to your home across India.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="container py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to="/services/$id" params={{ id: String(service.id) }}>
                    <Card className="group h-full border-border/60 hover:border-primary/40 hover:card-shadow transition-all duration-300 cursor-pointer overflow-hidden">
                      <CardContent className="p-6">
                        <div
                          className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} text-white mb-5 group-hover:scale-105 transition-transform`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>

                        <h3 className="text-lg font-display font-bold text-foreground mb-2">
                          {service.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {service.description}
                        </p>

                        <div className="space-y-1.5 mb-5">
                          {service.benefits.slice(0, 3).map((b, j) => (
                            <div
                              key={j}
                              className="flex items-center gap-2 text-xs text-muted-foreground"
                            >
                              <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                              {b}
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-border/60">
                          <div>
                            <p className="text-xs text-muted-foreground">
                              Starting from
                            </p>
                            <p className="text-base font-bold text-primary">
                              ₹{service.baseFeeINR.toLocaleString("en-IN")}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            className="gradient-teal text-white border-0 group-hover:shadow-teal transition-shadow"
                          >
                            Book <ChevronRight className="ml-1 h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="container pb-16">
          <div className="gradient-teal-light rounded-2xl p-8 md:p-12 text-center border border-primary/20">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-3">
              Can't find what you need?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Call us at <strong>8171516377</strong> and our care coordinators
              will help you find the right service.
            </p>
            <Button
              asChild
              size="lg"
              className="gradient-teal text-white border-0 shadow-teal"
            >
              <Link to="/book">
                Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
