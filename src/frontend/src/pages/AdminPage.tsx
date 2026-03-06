import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { STATIC_SERVICES } from "@/data/services";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import {
  useApproveProfessional,
  useGetAllBookings,
  useGetAllFranchiseEnquiries,
  useGetApprovedProfessionals,
  useGetPublishedBlogs,
  useIsCallerAdmin,
  usePublishBlog,
  useUpdateBookingStatus,
} from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarCheck,
  LayoutDashboard,
  Loader2,
  Lock,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { BookingStatus, ProfessionalStatus } from "../backend.d";

function getServiceName(serviceId: bigint) {
  const s = STATIC_SERVICES.find((s) => BigInt(s.id) === serviceId);
  return s?.name ?? `Service #${serviceId}`;
}

function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const map: Record<BookingStatus, string> = {
    [BookingStatus.confirmed]: "bg-green-100 text-green-700 border-green-200",
    [BookingStatus.pending]: "bg-yellow-100 text-yellow-700 border-yellow-200",
    [BookingStatus.completed]: "bg-blue-100 text-blue-700 border-blue-200",
    [BookingStatus.cancelled]: "bg-red-100 text-red-700 border-red-200",
  };
  return (
    <Badge className={`text-xs capitalize ${map[status] ?? "bg-muted"}`}>
      {status}
    </Badge>
  );
}

export default function AdminPage() {
  const { identity, login } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: bookings, isLoading: bookingsLoading } = useGetAllBookings();
  const { data: professionals, isLoading: prosLoading } =
    useGetApprovedProfessionals();
  const { data: blogs, isLoading: blogsLoading } = useGetPublishedBlogs();
  const { data: enquiries, isLoading: enquiriesLoading } =
    useGetAllFranchiseEnquiries();

  const updateBooking = useUpdateBookingStatus();
  const approvePro = useApproveProfessional();
  const publishBlog = usePublishBlog();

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
              Please sign in to access the admin dashboard.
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

  if (adminLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="container max-w-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-destructive/10 text-destructive mb-6">
              <Lock className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-display font-bold mb-3">
              Access Denied
            </h2>
            <p className="text-muted-foreground">
              You don't have administrator privileges.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleBookingStatusUpdate = async (
    bookingId: bigint,
    status: string,
  ) => {
    const statusMap: Record<string, BookingStatus> = {
      pending: BookingStatus.pending,
      confirmed: BookingStatus.confirmed,
      completed: BookingStatus.completed,
      cancelled: BookingStatus.cancelled,
    };
    const s = statusMap[status];
    if (!s) return;
    try {
      await updateBooking.mutateAsync({ bookingId, status: s });
      toast.success("Booking status updated");
    } catch {
      toast.error("Failed to update booking status");
    }
  };

  const handleApprove = async (id: bigint, status: ProfessionalStatus) => {
    try {
      await approvePro.mutateAsync({ professionalId: id, status });
      toast.success(`Professional ${status}`);
    } catch {
      toast.error("Action failed");
    }
  };

  const handlePublishBlog = async (blogId: bigint) => {
    try {
      await publishBlog.mutateAsync(blogId);
      toast.success("Blog published");
    } catch {
      toast.error("Failed to publish blog");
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
                Admin
              </Badge>
              <div className="flex items-center gap-3">
                <LayoutDashboard className="h-8 w-8 text-white" />
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white">
                  Admin Dashboard
                </h1>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="container py-8 md:py-12">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                label: "Total Bookings",
                value: bookings?.length ?? 0,
                icon: CalendarCheck,
              },
              {
                label: "Professionals",
                value: professionals?.length ?? 0,
                icon: Users,
              },
              {
                label: "Blog Articles",
                value: blogs?.length ?? 0,
                icon: BookOpen,
              },
              {
                label: "Franchise Enquiries",
                value: enquiries?.length ?? 0,
                icon: Building2,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Card key={i} className="border-border/60">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg gradient-teal text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-2xl font-display font-bold">
                          {item.value}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.label}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="bookings">
            <TabsList className="mb-6">
              <TabsTrigger value="bookings" data-ocid="admin.bookings_tab">
                <CalendarCheck className="h-4 w-4 mr-1.5" /> Bookings
              </TabsTrigger>
              <TabsTrigger
                value="professionals"
                data-ocid="admin.professionals_tab"
              >
                <Users className="h-4 w-4 mr-1.5" /> Professionals
              </TabsTrigger>
              <TabsTrigger value="blogs" data-ocid="admin.blogs_tab">
                <BookOpen className="h-4 w-4 mr-1.5" /> Blogs
              </TabsTrigger>
              <TabsTrigger value="franchise" data-ocid="admin.franchise_tab">
                <Building2 className="h-4 w-4 mr-1.5" /> Franchise
              </TabsTrigger>
            </TabsList>

            {/* Bookings Tab */}
            <TabsContent value="bookings">
              <Card className="border-border/60">
                <CardContent className="p-0 overflow-auto">
                  {bookingsLoading ? (
                    <div
                      className="p-6 space-y-3"
                      data-ocid="admin.bookings.loading_state"
                    >
                      {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                      ))}
                    </div>
                  ) : !bookings?.length ? (
                    <div
                      data-ocid="admin.bookings.empty_state"
                      className="p-10 text-center text-muted-foreground"
                    >
                      No bookings found
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Client</TableHead>
                          <TableHead>Service</TableHead>
                          <TableHead>City</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Fee</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {bookings.map((booking, idx) => (
                          <TableRow
                            key={booking.id.toString()}
                            data-ocid={`booking.item.${idx + 1}`}
                          >
                            <TableCell className="font-mono text-xs">
                              #{booking.id.toString()}
                            </TableCell>
                            <TableCell>
                              <div className="text-sm font-medium">
                                {booking.clientName}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {booking.clientPhone}
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">
                              {getServiceName(booking.serviceId)}
                            </TableCell>
                            <TableCell className="text-sm">
                              {booking.clientCity}
                            </TableCell>
                            <TableCell className="text-sm whitespace-nowrap">
                              {booking.preferredDate} {booking.preferredTime}
                            </TableCell>
                            <TableCell className="text-sm font-medium">
                              ₹
                              {Number(booking.totalFeeINR).toLocaleString(
                                "en-IN",
                              )}
                            </TableCell>
                            <TableCell>
                              <BookingStatusBadge status={booking.status} />
                            </TableCell>
                            <TableCell>
                              <Select
                                value={booking.status}
                                onValueChange={(v) =>
                                  handleBookingStatusUpdate(booking.id, v)
                                }
                              >
                                <SelectTrigger className="w-28 h-7 text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {Object.values(BookingStatus).map((s) => (
                                    <SelectItem
                                      key={s}
                                      value={s}
                                      className="text-xs"
                                    >
                                      {s}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Professionals Tab */}
            <TabsContent value="professionals">
              <Card className="border-border/60">
                <CardContent className="p-0 overflow-auto">
                  {prosLoading ? (
                    <div className="p-6 space-y-3">
                      {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                      ))}
                    </div>
                  ) : !professionals?.length ? (
                    <div
                      data-ocid="admin.professionals.empty_state"
                      className="p-10 text-center text-muted-foreground"
                    >
                      No professionals registered yet
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Specialization</TableHead>
                          <TableHead>City</TableHead>
                          <TableHead>Experience</TableHead>
                          <TableHead>Fee</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {professionals.map((pro, idx) => (
                          <TableRow
                            key={pro.id.toString()}
                            data-ocid={`admin.professional.row.${idx + 1}`}
                          >
                            <TableCell>
                              <div className="font-medium text-sm">
                                {pro.name}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {pro.contactPhone}
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">
                              {pro.specialization}
                            </TableCell>
                            <TableCell className="text-sm">
                              {pro.city}
                            </TableCell>
                            <TableCell className="text-sm">
                              {pro.experience}
                            </TableCell>
                            <TableCell className="text-sm font-medium">
                              ₹{Number(pro.feeINR).toLocaleString("en-IN")}
                            </TableCell>
                            <TableCell>
                              <Badge
                                className={`text-xs ${
                                  pro.status === ProfessionalStatus.approved
                                    ? "bg-green-100 text-green-700"
                                    : pro.status === ProfessionalStatus.pending
                                      ? "bg-yellow-100 text-yellow-700"
                                      : "bg-red-100 text-red-700"
                                }`}
                              >
                                {pro.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1.5">
                                {pro.status !== ProfessionalStatus.approved && (
                                  <Button
                                    size="sm"
                                    className="h-7 text-xs gradient-teal text-white border-0"
                                    onClick={() =>
                                      handleApprove(
                                        pro.id,
                                        ProfessionalStatus.approved,
                                      )
                                    }
                                    disabled={approvePro.isPending}
                                  >
                                    Approve
                                  </Button>
                                )}
                                {pro.status !== ProfessionalStatus.rejected && (
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    className="h-7 text-xs"
                                    onClick={() =>
                                      handleApprove(
                                        pro.id,
                                        ProfessionalStatus.rejected,
                                      )
                                    }
                                    disabled={approvePro.isPending}
                                  >
                                    Reject
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Blogs Tab */}
            <TabsContent value="blogs">
              <Card className="border-border/60">
                <CardContent className="p-0 overflow-auto">
                  {blogsLoading ? (
                    <div className="p-6 space-y-3">
                      {[1, 2].map((i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                      ))}
                    </div>
                  ) : !blogs?.length ? (
                    <div
                      data-ocid="admin.blogs.empty_state"
                      className="p-10 text-center text-muted-foreground"
                    >
                      No blog posts yet
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Author</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {blogs.map((blog, idx) => (
                          <TableRow
                            key={blog.id.toString()}
                            data-ocid={`admin.blog.row.${idx + 1}`}
                          >
                            <TableCell className="font-medium text-sm max-w-xs truncate">
                              {blog.title}
                            </TableCell>
                            <TableCell className="text-sm">
                              {blog.authorName}
                            </TableCell>
                            <TableCell className="text-sm">
                              {blog.category}
                            </TableCell>
                            <TableCell>
                              <Badge
                                className={`text-xs ${
                                  blog.status === "published"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-yellow-100 text-yellow-700"
                                }`}
                              >
                                {blog.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {blog.status !== "published" && (
                                <Button
                                  size="sm"
                                  className="h-7 text-xs gradient-teal text-white border-0"
                                  onClick={() => handlePublishBlog(blog.id)}
                                  disabled={publishBlog.isPending}
                                >
                                  Publish
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Franchise Tab */}
            <TabsContent value="franchise">
              <Card className="border-border/60">
                <CardContent className="p-0 overflow-auto">
                  {enquiriesLoading ? (
                    <div className="p-6 space-y-3">
                      {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                      ))}
                    </div>
                  ) : !enquiries?.length ? (
                    <div
                      data-ocid="admin.franchise.empty_state"
                      className="p-10 text-center text-muted-foreground"
                    >
                      No franchise enquiries yet
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>City</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Investment</TableHead>
                          <TableHead>Message</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {enquiries.map((enq, idx) => (
                          <TableRow
                            key={enq.id.toString()}
                            data-ocid={`admin.franchise.row.${idx + 1}`}
                          >
                            <TableCell className="font-medium text-sm">
                              {enq.name}
                            </TableCell>
                            <TableCell className="text-sm">
                              {enq.city}
                            </TableCell>
                            <TableCell className="text-sm">
                              {enq.contactPhone}
                            </TableCell>
                            <TableCell className="text-sm">
                              {enq.email}
                            </TableCell>
                            <TableCell className="text-sm">
                              {enq.investmentCapacity}
                            </TableCell>
                            <TableCell className="text-sm max-w-xs truncate">
                              {enq.message}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </main>
      <Footer />
    </div>
  );
}
