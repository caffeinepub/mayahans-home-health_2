import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Camera,
  Heart,
  MapPin,
  Megaphone,
  Mic2,
  Music,
  Palette,
  Phone,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

const medicalEventServices = [
  {
    title: "Health Camps",
    desc: "Organize large-scale health screening and awareness camps in communities, corporates, and schools.",
  },
  {
    title: "Medical Awareness Drives",
    desc: "Create impactful campaigns to spread awareness about preventive healthcare and chronic disease management.",
  },
  {
    title: "Corporate Wellness Programs",
    desc: "Comprehensive wellness programs for organizations including health checkups, yoga, and mental health sessions.",
  },
  {
    title: "Blood Donation Camps",
    desc: "End-to-end management of blood donation drives with certified medical teams.",
  },
  {
    title: "Doctor Panel Arrangement",
    desc: "Arrange specialist doctors and healthcare professionals for events and camps.",
  },
  {
    title: "Medical Seminar Management",
    desc: "Professional management of medical conferences, CME events, and health summits.",
  },
];

const weddingServices = [
  {
    icon: Sparkles,
    label: "Planning",
    desc: "Complete event conceptualization, timeline, and coordination",
  },
  {
    icon: Camera,
    label: "Photography",
    desc: "Professional photography and videography teams",
  },
  {
    icon: Palette,
    label: "Decor",
    desc: "Stunning floral and thematic decoration setups",
  },
  {
    icon: Megaphone,
    label: "Digital Marketing",
    desc: "Social media coverage and digital promotion",
  },
  {
    icon: Music,
    label: "DJ Player",
    desc: "Top DJs and sound system management",
  },
  {
    icon: Mic2,
    label: "Anchor",
    desc: "Experienced bilingual anchors and emcees",
  },
  {
    icon: Sparkles,
    label: "Makeup Artist",
    desc: "Bridal and occasion makeup by expert artists",
  },
];

export default function EventPlanningPage() {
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
                Event Planning & Management
              </Badge>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Medical Events & Wedding Planning
              </h1>
              <p className="text-white/80 text-lg leading-relaxed">
                From medical health camps to grand weddings — we plan and manage
                every detail with professionalism and care.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Medical Event Planning */}
        <section className="container py-14 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl gradient-teal text-white">
                <CalendarCheck className="h-6 w-6" />
              </div>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Medical Events
              </Badge>
            </div>
            <h2 className="text-3xl font-display font-bold mb-3">
              Medical Event Planning & Management Services
            </h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              MAYAHANS offers comprehensive medical event management solutions
              for organizations, communities, and healthcare institutions across
              India.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {medicalEventServices.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="h-full border-border/60 hover:border-primary/30 hover:card-shadow transition-all duration-300">
                  <CardContent className="p-5">
                    <div className="h-2 w-8 rounded-full bg-gradient-to-r from-teal-mid to-teal-light mb-4" />
                    <h3 className="font-display font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="gradient-teal-light rounded-2xl p-6 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-semibold text-foreground mb-1">
                Plan a Medical Event
              </h3>
              <p className="text-sm text-muted-foreground">
                Contact us to discuss your healthcare event requirements
              </p>
            </div>
            <Button
              asChild
              className="gradient-teal text-white border-0 shadow-teal shrink-0"
            >
              <Link to="/book">
                Book Event Planning <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <Separator className="container" />

        {/* Wedding Planning */}
        <section className="container py-14 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 text-white">
                <Heart className="h-6 w-6" />
              </div>
              <Badge className="bg-pink-50 text-pink-600 border-pink-200">
                Wedding Planning
              </Badge>
            </div>
            <h2 className="text-3xl font-display font-bold mb-3">
              Wedding Planner & Management
            </h2>
            <p className="text-muted-foreground mb-2 leading-relaxed max-w-2xl">
              A premium wedding planning service by{" "}
              <strong>Shanti Gera Film City</strong> and{" "}
              <strong>Kratav Arora Digital Media</strong>. Available all across
              India.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-10">
            {weddingServices.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="h-full border-border/60 hover:border-pink-300 hover:shadow-md transition-all duration-300">
                    <CardContent className="p-5">
                      <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-rose-400 text-white mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display font-semibold mb-1">
                        {item.label}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          >
            <Card className="border-pink-200 bg-pink-50/50">
              <CardContent className="p-6">
                <h3 className="font-display font-semibold mb-4 text-lg">
                  Karnal Market Head
                </h3>
                <p className="font-semibold text-foreground mb-1">
                  Priyanka Ghosh
                </p>
                <a
                  href="tel:7011526263"
                  className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  7011526263
                </a>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                  <MapPin className="h-3.5 w-3.5" />
                  Karnal, Haryana
                </div>
              </CardContent>
            </Card>

            <Card className="border-pink-200 bg-pink-50/50">
              <CardContent className="p-6">
                <h3 className="font-display font-semibold mb-4 text-lg">
                  All India Enquiries
                </h3>
                <div className="space-y-2">
                  {["9897529183", "9219842154"].map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      {phone}
                    </a>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                  <MapPin className="h-3.5 w-3.5" />
                  Available Pan India
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-8 md:p-10 text-white text-center">
            <Heart className="h-10 w-10 mx-auto mb-4 fill-white/30 text-white" />
            <h3 className="text-2xl font-display font-bold mb-3">
              Plan Your Dream Wedding
            </h3>
            <p className="text-white/80 mb-6 max-w-lg mx-auto">
              Let us create unforgettable memories for your special day. Contact
              us today for a personalized wedding plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-pink-600 hover:bg-white/90 font-semibold"
              >
                <Link to="/book">
                  Book Wedding Planning <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <a href="tel:9897529183">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 text-white bg-white/10 hover:bg-white/20"
                >
                  <Phone className="mr-2 h-4 w-4" /> Call Now
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
