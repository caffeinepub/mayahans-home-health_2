import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { STATIC_SERVICES } from "@/data/services";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

const cities = [
  { name: "Delhi", phones: ["8171516377", "9289480236"] },
  { name: "Noida / NCR", phones: ["8171516377", "7017086313"] },
  { name: "Chandigarh", phones: ["9915522626"] },
  { name: "Gurgaon", phones: ["7017086313"] },
  { name: "Patna", phones: ["8171516377"] },
  { name: "All India", phones: ["8171516377"], highlight: true },
];

const stats = [
  { value: "10,000+", label: "Happy Patients" },
  { value: "500+", label: "Expert Professionals" },
  { value: "15+", label: "Cities Covered" },
  { value: "24/7", label: "Available" },
];

const testimonials = [
  {
    name: "Sunita Sharma",
    city: "Delhi",
    text: "The home nurse service was exceptional. The nurse was professional, caring, and my mother recovered beautifully after surgery.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    city: "Noida",
    text: "Physiotherapy at home saved me so much trouble. The therapist was experienced and my knee healed faster than expected.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    city: "Gurgaon",
    text: "MAYAHANS elderly care team has been a blessing for our family. Our father is happy and well-looked-after every day.",
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ── Hero ─────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/assets/generated/mayahans-hero.dim_1200x500.jpg"
              alt="MAYAHANS Home Health Care"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-transparent" />
          </div>

          <div className="relative container py-24 md:py-32 lg:py-40">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm">
                🏥 All India Home Healthcare
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
                Caring for You,{" "}
                <span className="text-teal-light">At Your Home</span>
              </h1>
              <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
                MAYAHANS brings world-class healthcare to your doorstep. Trusted
                nurses, doctors, therapists, and wellness experts — all at home,
                all across India.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  size="lg"
                  data-ocid="hero.primary_button"
                  className="gradient-teal text-white border-0 shadow-teal-lg text-base px-8 hover:opacity-90 transition-opacity"
                >
                  <Link to="/book">
                    Book a Service <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm text-base px-8"
                >
                  <Link to="/services">Explore Services</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Stats Bar ─────────────────────────────────── */}
        <section className="gradient-teal">
          <div className="container py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-white"
                >
                  <div className="text-3xl font-display font-bold">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Services Grid ─────────────────────────────── */}
        <section className="container py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Comprehensive Home Healthcare
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From medical consultations to wellness retreats — we bring
              professional healthcare directly to your home.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {STATIC_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.id} variants={itemVariants}>
                  <Link to="/services/$id" params={{ id: String(service.id) }}>
                    <Card className="group h-full border-border/60 hover:border-primary/40 transition-all duration-300 hover:card-shadow cursor-pointer overflow-hidden">
                      <CardContent className="p-5">
                        <div
                          className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${service.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-display font-semibold text-foreground mb-2 leading-tight">
                          {service.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                          {service.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-primary">
                            From ₹{service.baseFeeINR.toLocaleString("en-IN")}
                          </span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="text-center mt-10">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary/10"
            >
              <Link to="/services">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* ── Why Choose Us ─────────────────────────────── */}
        <section className="gradient-teal-light py-16 md:py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
                Why MAYAHANS
              </Badge>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Healthcare You Can Trust
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  title: "Verified Professionals",
                  desc: "All care providers are background-verified, licensed, and trained to the highest standards.",
                },
                {
                  title: "All India Coverage",
                  desc: "Serving Delhi, Noida, Gurgaon, Chandigarh, Patna and expanding rapidly across India.",
                },
                {
                  title: "24/7 Availability",
                  desc: "Round-the-clock support for emergencies and scheduled care, any time you need.",
                },
                {
                  title: "Affordable Pricing",
                  desc: "Transparent pricing in Indian Rupees with no hidden fees. Quality care at accessible rates.",
                },
                {
                  title: "Personalized Care Plans",
                  desc: "Every care plan is customized to your specific health needs and recovery goals.",
                },
                {
                  title: "Family Support",
                  desc: "We keep families informed and involved in care decisions at every step.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex items-start gap-4 p-5 bg-white/60 rounded-xl border border-border/40"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── All India Coverage ────────────────────────── */}
        <section className="container py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
              Coverage
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              All India Home Facility
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Reach out to your nearest center for prompt home healthcare
              services.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10"
          >
            {cities.map((city) => (
              <motion.div key={city.name} variants={itemVariants}>
                <Card
                  className={`overflow-hidden border-border/60 ${city.highlight ? "ring-2 ring-primary/50" : ""}`}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display font-semibold text-foreground">
                        {city.name}
                      </h3>
                      {city.highlight && (
                        <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                          Nationwide
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-1">
                      {city.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {phone}
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Addresses */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              "Near Sona Palace Banquet, Khemni Chak, Patna",
              "Dr. Ravi Arora, Near Chaddha Palace, Prince Road, Moradabad",
              "Sec 43, Gurgaon",
            ].map((address, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-muted/40 rounded-lg"
              >
                <MapPin className="h-4 w-4 text-primary mt-1 shrink-0" />
                <span className="text-sm text-muted-foreground">{address}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Testimonials ──────────────────────────────── */}
        <section className="bg-foreground py-16 md:py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge className="mb-3 bg-white/10 text-white/80 border-white/20">
                Patient Stories
              </Badge>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Trusted by Families Across India
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {testimonials.map((t, i) => (
                <motion.div key={i} variants={itemVariants}>
                  <Card className="bg-white/5 border-white/10 h-full">
                    <CardContent className="p-6">
                      <div className="flex gap-0.5 mb-4">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star
                            key={j}
                            className="h-4 w-4 text-gold fill-gold"
                          />
                        ))}
                      </div>
                      <p className="text-white/80 text-sm leading-relaxed mb-4 italic">
                        "{t.text}"
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full gradient-teal flex items-center justify-center text-white text-xs font-bold">
                          {t.name[0]}
                        </div>
                        <div>
                          <p className="text-white text-sm font-semibold">
                            {t.name}
                          </p>
                          <p className="text-white/50 text-xs">{t.city}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── CTA Banner ────────────────────────────────── */}
        <section className="container py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-teal rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white translate-x-1/3 translate-y-1/3" />
            </div>
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Ready for Care at Your Doorstep?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                Book your first consultation today. Our team is ready to bring
                professional healthcare to your home, anywhere in India.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-primary font-semibold hover:bg-white/90 shadow-lg px-8"
                >
                  <Link to="/book">
                    Book Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/50 text-white bg-white/10 hover:bg-white/20 px-8"
                >
                  <Link to="/register-professional">Join as Professional</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
