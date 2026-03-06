import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useGetPublishedBlogs } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calendar, PenLine, User } from "lucide-react";
import { motion } from "motion/react";

// Static fallback blogs
const FALLBACK_BLOGS = [
  {
    id: BigInt(1),
    title: "5 Benefits of Physiotherapy at Home",
    content:
      "Physiotherapy at home offers unparalleled convenience and personalized care...",
    authorName: "Dr. Priya Singh",
    category: "Physiotherapy",
    createdAt: BigInt(Date.now() * 1_000_000 - 7 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(2),
    title: "Why Elderly Care at Home is Better Than Nursing Homes",
    content:
      "Research consistently shows that elderly individuals recover faster and live happier lives...",
    authorName: "Rajesh Sharma",
    category: "Elderly Care",
    createdAt: BigInt(Date.now() * 1_000_000 - 14 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(3),
    title: "Yoga for Post-Surgery Recovery: A Complete Guide",
    content:
      "Yoga has been proven to significantly accelerate post-surgical recovery when practiced correctly...",
    authorName: "Anita Yoga",
    category: "Yoga & Wellness",
    createdAt: BigInt(Date.now() * 1_000_000 - 21 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(4),
    title: "Managing Diabetes at Home: Practical Tips",
    content:
      "Diabetes management at home requires a holistic approach combining diet, exercise, and regular monitoring...",
    authorName: "Dr. Anil Gupta",
    category: "E Medical Consultation",
    createdAt: BigInt(Date.now() * 1_000_000 - 28 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(5),
    title: "Understanding Palliative Care: A Family Guide",
    content:
      "Palliative care focuses on providing relief from the pain, symptoms, and stress of serious illness...",
    authorName: "Dr. Sunita Mehta",
    category: "Palliative Care",
    createdAt: BigInt(Date.now() * 1_000_000 - 35 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(6),
    title: "Diet Planning for Post-Surgery Patients",
    content:
      "Nutrition plays a crucial role in post-surgical recovery. The right diet can speed up healing...",
    authorName: "Nutritionist Kavita",
    category: "Personal Trainer & Diet",
    createdAt: BigInt(Date.now() * 1_000_000 - 42 * 24 * 3600 * 1_000_000_000),
  },
];

function formatDate(nanoTimestamp: bigint) {
  try {
    const ms = Number(nanoTimestamp) / 1_000_000;
    return new Date(ms).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "Recently";
  }
}

export default function BlogListPage() {
  const { identity } = useInternetIdentity();
  const { data: blogs, isLoading } = useGetPublishedBlogs();

  const displayBlogs = blogs?.length ? blogs : FALLBACK_BLOGS;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="gradient-teal py-12 md:py-16">
          <div className="container flex items-start justify-between flex-wrap gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                Health Blog
              </Badge>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                Healthcare Insights & Tips
              </h1>
              <p className="text-white/80">
                Expert articles on home healthcare, wellness, and medical
                guidance.
              </p>
            </motion.div>
            {identity && (
              <Button
                asChild
                className="bg-white text-primary hover:bg-white/90 font-semibold shrink-0"
              >
                <Link to="/blog/write">
                  <PenLine className="mr-2 h-4 w-4" /> Write Article
                </Link>
              </Button>
            )}
          </div>
        </section>

        {/* Blog Grid */}
        <section className="container py-10 md:py-14">
          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="blog.loading_state"
            >
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="border-border/60">
                  <CardContent className="p-5">
                    <Skeleton className="h-5 w-24 mb-3" />
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4 mb-4" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {displayBlogs.map((blog, idx) => (
                <motion.div
                  key={blog.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  data-ocid={`blog.item.${idx + 1}`}
                >
                  <Link to="/blog/$id" params={{ id: blog.id.toString() }}>
                    <Card className="group h-full border-border/60 hover:border-primary/30 hover:card-shadow transition-all duration-300 cursor-pointer">
                      <CardContent className="p-5">
                        <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs">
                          {blog.category}
                        </Badge>
                        <h3 className="font-display font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                          {blog.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                          {blog.content.substring(0, 120)}...
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {blog.authorName}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(blog.createdAt)}
                            </div>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          {!isLoading && displayBlogs.length === 0 && (
            <div data-ocid="blog.empty_state" className="text-center py-16">
              <BookOpen className="h-14 w-14 mx-auto mb-4 text-muted-foreground/30" />
              <h2 className="text-xl font-display font-semibold mb-2">
                No Articles Yet
              </h2>
              <p className="text-muted-foreground">
                Check back soon for health tips and insights.
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
