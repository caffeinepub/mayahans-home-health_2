import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { STATIC_SERVICES } from "@/data/services";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useGetMyBookings } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  IndianRupee,
  Lock,
  MapPin,
} from "lucide-react";
import { motion } from "motion/react";
import { BookingStatus } from "../backend.d";

function statusConfig(status: BookingStatus) {
  switch (status) {
    case BookingStatus.confirmed:
      return {
        label: "Confirmed",
        className: "bg-green-100 text-green-700 border-green-200",
      };
    case BookingStatus.pending:
      return {
        label: "Pending",
        className: "bg-yellow-100 text-yellow-700 border-yellow-200",
      };
    case BookingStatus.completed:
      return {
        label: "Completed",
        className: "bg-blue-100 text-blue-700 border-blue-200",
      };
    case BookingStatus.cancelled:
      return {
        label: "Cancelled",
        className: "bg-red-100 text-red-700 border-red-200",
      };
    default:
      return {
        label: String(status),
        className: "bg-muted text-muted-foreground",
      };
  }
}

function getServiceName(serviceId: bigint) {
  const service = STATIC_SERVICES.find((s) => BigInt(s.id) === serviceId);
  return service?.name ?? `Service #${serviceId}`;
}

export default function MyBookingsPage() {
  const { identity, login } = useInternetIdentity();
  const { data: bookings, isLoading } = useGetMyBookings();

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
              Please sign in to view your bookings.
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
                My Bookings
              </Badge>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                Your Service Bookings
              </h1>
              <p className="text-white/80">
                Track and manage all your home care appointments.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-10 md:py-14">
          {isLoading ? (
            <div className="space-y-4" data-ocid="bookings.loading_state">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border-border/60">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <Skeleton className="h-5 w-48" />
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-4 w-64" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : !bookings?.length ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              data-ocid="bookings.empty_state"
              className="text-center py-16"
            >
              <CalendarDays className="h-14 w-14 mx-auto mb-5 text-muted-foreground/30" />
              <h2 className="text-xl font-display font-semibold mb-3">
                No Bookings Yet
              </h2>
              <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                You haven't booked any services yet. Start your care journey
                today.
              </p>
              <Button
                asChild
                className="gradient-teal text-white border-0 shadow-teal"
              >
                <Link to="/book">
                  Book a Service <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {bookings.map((booking, idx) => {
                const status = statusConfig(booking.status);
                const ocidIdx = idx + 1;
                return (
                  <motion.div
                    key={booking.id.toString()}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    data-ocid={`booking.item.${ocidIdx}`}
                  >
                    <Card className="border-border/60 hover:border-primary/30 transition-colors">
                      <CardContent className="p-5 md:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-display font-semibold text-foreground">
                                {getServiceName(booking.serviceId)}
                              </h3>
                              <Badge className={`text-xs ${status.className}`}>
                                {status.label}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1.5">
                                <CalendarDays className="h-3.5 w-3.5" />
                                {booking.preferredDate}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5" />
                                {booking.preferredTime}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5" />
                                {booking.clientCity}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <IndianRupee className="h-3.5 w-3.5" />
                                {Number(booking.totalFeeINR).toLocaleString(
                                  "en-IN",
                                )}
                              </div>
                            </div>
                            {booking.notes && (
                              <p className="text-xs text-muted-foreground mt-2 bg-muted/30 px-3 py-1.5 rounded-md">
                                {booking.notes}
                              </p>
                            )}
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-xs text-muted-foreground">
                              Booking #{booking.id.toString()}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
