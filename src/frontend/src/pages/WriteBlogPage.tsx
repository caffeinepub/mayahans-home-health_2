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
import { STATIC_SERVICES } from "@/data/services";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useCreateBlog, usePublishBlog } from "@/hooks/useQueries";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Loader2, Lock, PenLine } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const CATEGORIES = [
  "General Health",
  ...STATIC_SERVICES.map((s) => s.name),
  "Nutrition",
  "Mental Health",
  "Preventive Care",
];

export default function WriteBlogPage() {
  const { identity, login } = useInternetIdentity();
  const navigate = useNavigate();
  const createBlog = useCreateBlog();
  const publishBlog = usePublishBlog();

  const [form, setForm] = useState({ title: "", content: "", category: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.content || !form.category) {
      toast.error("Please fill all fields");
      return;
    }
    try {
      const blogId = await createBlog.mutateAsync({
        title: form.title,
        content: form.content,
        category: form.category,
      });
      await publishBlog.mutateAsync(blogId);
      toast.success("Article published successfully!");
      await navigate({ to: "/blog" });
    } catch {
      toast.error("Failed to publish. Please try again.");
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
              Please sign in to write and publish articles.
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

  const isSubmitting = createBlog.isPending || publishBlog.isPending;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="gradient-teal py-12 md:py-16">
          <div className="container">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                Write Article
              </Badge>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                Share Your Health Insights
              </h1>
              <p className="text-white/80">
                Write and publish healthcare articles for the MAYAHANS
                community.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-10 md:py-14 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-border/60">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-2 mb-6">
                  <PenLine className="h-5 w-5 text-primary" />
                  <h2 className="font-display font-semibold">New Article</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="blog-title">
                      Article Title <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="blog-title"
                      data-ocid="blog.title_input"
                      placeholder="e.g. 5 Benefits of Home Physiotherapy"
                      value={form.title}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, title: e.target.value }))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>
                      Category <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={form.category}
                      onValueChange={(v) =>
                        setForm((p) => ({ ...p, category: v }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category..." />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="blog-content">
                      Content <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="blog-content"
                      data-ocid="blog.content_textarea"
                      placeholder="Write your article here... Use **bold** for headings and - for bullet points."
                      rows={16}
                      value={form.content}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, content: e.target.value }))
                      }
                      className="font-mono text-sm resize-y min-h-60"
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Tip: Use **text** for bold headings, - for bullet points
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      size="lg"
                      data-ocid="blog.submit_button"
                      disabled={isSubmitting}
                      className="gradient-teal text-white border-0 shadow-teal flex-1"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Publishing...
                        </>
                      ) : (
                        <>
                          Publish Article{" "}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => void navigate({ to: "/blog" })}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
