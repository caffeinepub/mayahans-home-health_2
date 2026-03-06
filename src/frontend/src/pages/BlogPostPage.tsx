import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetPublishedBlogs } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Calendar, User } from "lucide-react";
import { motion } from "motion/react";

// Fallback blogs matching BlogListPage
const FALLBACK_BLOGS = [
  {
    id: BigInt(1),
    title: "5 Benefits of Physiotherapy at Home",
    content: `Physiotherapy at home offers unparalleled convenience and personalized care that clinic-based therapy simply cannot match. When a qualified physiotherapist visits your home, they work in your actual living environment — understanding the spaces you navigate daily and tailoring exercises to your real-world needs.

**1. Comfort and Familiarity**
Recovering in familiar surroundings reduces anxiety and promotes faster healing. Patients tend to be more relaxed at home, which directly improves treatment outcomes.

**2. Personalized Environment Assessment**
Home physiotherapists can assess and modify your living space to prevent falls and future injuries — something impossible in a clinic setting.

**3. Family Involvement**
Family members can observe sessions, learn assistance techniques, and provide ongoing support between visits.

**4. Consistent Progress**
With regular home visits, physiotherapists monitor your space and progress more holistically, ensuring consistent improvement.

**5. No Transportation Stress**
For those recovering from surgery or managing chronic pain, the simple act of traveling to a clinic can be exhausting and painful. Home physiotherapy eliminates this barrier entirely.

At MAYAHANS, our certified physiotherapists bring advanced equipment and proven techniques directly to your doorstep across India.`,
    authorName: "Dr. Priya Singh",
    category: "Physiotherapy",
    createdAt: BigInt(Date.now() * 1_000_000 - 7 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(2),
    title: "Why Elderly Care at Home is Better Than Nursing Homes",
    content: `Research consistently shows that elderly individuals recover faster and live happier lives when they remain in their own homes. The comfort of familiar surroundings, personal belongings, and family proximity creates a healing environment that institutions struggle to replicate.

**Emotional Well-being**
Being in one's own home preserves dignity and independence. Elderly individuals in familiar environments show lower rates of depression and cognitive decline compared to nursing home residents.

**Personalized Attention**
One-on-one care from a dedicated caregiver means your loved one receives undivided attention. In nursing homes, staff-to-patient ratios often mean limited personal time.

**Family Bonds**
Home care keeps families connected. Daily visits become natural rather than scheduled events. Children and grandchildren can visit freely, maintaining crucial emotional bonds.

**Reduced Infection Risk**
Healthcare facilities carry inherent infection risks. Home environments, properly managed, significantly reduce exposure to hospital-acquired infections.

**Cost Considerations**
While nursing homes appear comparable in cost, home care services can be tailored precisely to needs — avoiding unnecessary services and reducing overall expenditure.

MAYAHANS provides comprehensive elderly care services with trained, compassionate caregivers available across Delhi, Noida, Gurgaon, Chandigarh, and Patna.`,
    authorName: "Rajesh Sharma",
    category: "Elderly Care",
    createdAt: BigInt(Date.now() * 1_000_000 - 14 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(3),
    title: "Yoga for Post-Surgery Recovery: A Complete Guide",
    content: `Yoga has been proven to significantly accelerate post-surgical recovery when practiced correctly and under proper guidance. The combination of gentle movement, breathing exercises, and mindfulness creates optimal conditions for healing.

**When to Start**
Always consult your surgeon before beginning any post-surgery yoga practice. Generally, gentle breathing exercises (pranayama) can begin within days, while physical postures require clearance based on your specific procedure.

**Recommended Practices**

*Pranayama (Breathing)*: Deep diaphragmatic breathing improves oxygenation, reduces inflammation, and calms the nervous system. Practice 10 minutes morning and evening.

*Gentle Stretching*: Slow, mindful stretches prevent scar tissue buildup and improve circulation without straining healing tissues.

*Yoga Nidra*: This guided relaxation technique promotes deep rest and accelerates tissue repair through the parasympathetic nervous system response.

**Precautions**
- Never push through pain during recovery yoga
- Modify all poses to avoid straining the surgical site
- Work with a certified yoga therapist, not a general instructor

MAYAHANS' certified yoga instructors specialize in therapeutic yoga for post-surgery patients, visiting your home with appropriate equipment and personalized programs.`,
    authorName: "Anita Yoga",
    category: "Yoga & Wellness",
    createdAt: BigInt(Date.now() * 1_000_000 - 21 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(4),
    title: "Managing Diabetes at Home: Practical Tips",
    content: `Diabetes management at home requires a holistic approach combining diet, exercise, and regular monitoring. With proper guidance and the right tools, most diabetics can maintain excellent control without frequent hospital visits.

**Blood Sugar Monitoring**
Invest in a quality glucometer and test regularly — fasting, post-meal, and before bed. Keep a log to identify patterns and share with your doctor during telemedicine consultations.

**Dietary Guidelines**
- Choose low glycemic index foods
- Distribute meals evenly throughout the day
- Control portion sizes consistently
- Stay hydrated with water, not sugary drinks

**Exercise Routine**
30 minutes of moderate exercise daily dramatically improves insulin sensitivity. Walking is excellent; swimming and cycling are ideal for those with joint issues.

**Foot Care**
Daily foot inspection, proper footwear, and keeping feet clean and moisturized prevents the most serious diabetic complications.

**Mental Health**
Diabetes management is a lifelong commitment that can cause significant stress. Regular counseling and support groups help maintain motivation and adherence.

MAYAHANS provides e-medical consultations with experienced diabetologists who create personalized management plans for home-based care.`,
    authorName: "Dr. Anil Gupta",
    category: "E Medical Consultation",
    createdAt: BigInt(Date.now() * 1_000_000 - 28 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(5),
    title: "Understanding Palliative Care: A Family Guide",
    content: `Palliative care focuses on providing relief from the pain, symptoms, and stress of serious illness. It's not about giving up — it's about maximizing quality of life for both patient and family at every stage of illness.

**Who Benefits from Palliative Care**
Anyone living with a serious illness can benefit: cancer, heart failure, COPD, kidney disease, Alzheimer's, and many other conditions. Age is no barrier; palliative care serves patients of all ages.

**What Palliative Care Provides**
- Comprehensive pain and symptom management
- Emotional and psychological support
- Spiritual care according to beliefs
- Practical guidance for families
- Coordination with all other treating physicians

**Home-Based Palliative Care Advantages**
Receiving palliative care at home preserves dignity and comfort. Familiar surroundings, family presence, and personalized attention create a healing environment that supports both physical comfort and emotional peace.

**Supporting a Loved One**
Caregiving is emotionally demanding. MAYAHANS' palliative team provides caregiver support, respite care, and grief counseling to ensure the entire family's wellbeing throughout the journey.

**Having Difficult Conversations**
Our palliative care coordinators help families navigate challenging discussions about treatment goals, advance directives, and end-of-life preferences with compassion and clarity.`,
    authorName: "Dr. Sunita Mehta",
    category: "Palliative Care",
    createdAt: BigInt(Date.now() * 1_000_000 - 35 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(6),
    title: "Diet Planning for Post-Surgery Patients",
    content: `Nutrition plays a crucial role in post-surgical recovery. The right diet can speed up healing, reduce complications, and rebuild strength more effectively than medication alone.

**Protein: The Foundation of Recovery**
Surgery creates increased protein demands for tissue repair. Include lean meats, eggs, dairy, legumes, and tofu at every meal. A typical post-surgery patient needs 1.5-2g of protein per kilogram of body weight daily.

**Anti-Inflammatory Foods**
- Fatty fish (salmon, sardines) for omega-3s
- Turmeric with black pepper — nature's anti-inflammatory
- Colorful vegetables and fruits for antioxidants
- Green tea instead of regular tea or coffee

**Vitamins for Healing**
- Vitamin C (citrus, guava, amla) for collagen synthesis
- Zinc (pumpkin seeds, chickpeas) for wound healing
- Vitamin A (carrots, spinach) for immune function

**Hydration**
Proper hydration is often overlooked. Aim for 8-10 glasses of water daily. Dehydration slows healing and increases infection risk.

**Foods to Avoid**
- Processed foods with high sodium
- Sugar and refined carbohydrates
- Alcohol during the recovery period
- Excessive caffeine

MAYAHANS' certified nutritionists create personalized post-surgery meal plans and visit your home to ensure proper implementation and monitoring.`,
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

function renderContent(content: string) {
  const lines = content.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return (
        <h3 key={i} className="text-lg font-display font-bold mt-5 mb-2">
          {line.slice(2, -2)}
        </h3>
      );
    }
    if (line.startsWith("*") && line.endsWith("*")) {
      const inner = line.slice(1, -1);
      const colonIdx = inner.indexOf(":");
      if (colonIdx > -1) {
        return (
          <p key={i} className="mb-1.5 text-foreground">
            <strong>{inner.substring(0, colonIdx)}</strong>:
            {inner.substring(colonIdx + 1)}
          </p>
        );
      }
      return (
        <p key={i} className="italic mb-1.5">
          {inner}
        </p>
      );
    }
    if (line.startsWith("- ")) {
      return (
        <li key={i} className="ml-4 mb-1 text-muted-foreground list-disc">
          {line.slice(2)}
        </li>
      );
    }
    if (line.trim() === "") return <br key={i} />;
    return (
      <p key={i} className="mb-3 text-muted-foreground leading-relaxed">
        {line}
      </p>
    );
  });
}

export default function BlogPostPage() {
  const pathParts =
    typeof window !== "undefined" ? window.location.pathname.split("/") : [];
  const id = pathParts[pathParts.length - 1];
  const { data: blogs, isLoading } = useGetPublishedBlogs();

  const allBlogs = blogs?.length ? blogs : FALLBACK_BLOGS;
  const blog = allBlogs.find((b) => b.id.toString() === id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-20 text-center">
          <div className="inline-block h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-20 text-center">
          <BookOpen className="h-14 w-14 mx-auto mb-5 text-muted-foreground/30" />
          <h1 className="text-2xl font-display font-bold mb-4">
            Article Not Found
          </h1>
          <Button asChild>
            <Link to="/blog">Back to Blog</Link>
          </Button>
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
          <div className="container max-w-3xl">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                {blog.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 leading-tight">
                {blog.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-white/70">
                <div className="flex items-center gap-1.5">
                  <User className="h-4 w-4" /> {blog.authorName}
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {formatDate(blog.createdAt)}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="container py-10 md:py-14 max-w-3xl">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="prose-custom"
          >
            {renderContent(blog.content)}
          </motion.article>

          <div className="mt-10 pt-6 border-t border-border">
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              <Link to="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" /> All Articles
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
