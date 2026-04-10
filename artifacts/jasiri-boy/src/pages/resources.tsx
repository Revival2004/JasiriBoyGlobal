import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Clock, ArrowRight } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const articles = [
  {
    title: "Understanding Your Emotions as a Man",
    excerpt: "Why the stoic ideal is fundamentally misunderstood, and how embracing emotional granularity actually increases your resilience and strength in crisis.",
    time: "5 min read",
    category: "Emotional Intelligence"
  },
  {
    title: "Building Financial Discipline from the Ground Up",
    excerpt: "Money is an amplifier of character. Practical frameworks for establishing financial responsibility before you have major obligations.",
    time: "7 min read",
    category: "Financial Literacy"
  },
  {
    title: "What Healthy Masculinity Actually Looks Like",
    excerpt: "Moving past the toxic/alpha binary to discover a grounded, purpose-driven model of manhood that serves both the individual and the community.",
    time: "6 min read",
    category: "Identity"
  },
  {
    title: "How to Lead When No One Taught You How",
    excerpt: "Leadership isn't about volume; it's about stability. A guide to stepping up in your family or community when you lack a prior blueprint.",
    time: "8 min read",
    category: "Leadership"
  },
  {
    title: "The Cycle of Silence: Why Men Don't Talk",
    excerpt: "Examining the roots of male isolation and practical steps to break the habit of handling every burden entirely alone.",
    time: "5 min read",
    category: "Mental Health"
  },
  {
    title: "Brotherhood and Accountability",
    excerpt: "Why lone wolves starve. How to cultivate deep, honest friendships with other men who will hold you to your highest standard.",
    time: "4 min read",
    category: "Community"
  }
];

export function Resources() {
  return (
    <div className="w-full bg-background pt-12 pb-24">
      <SEO
        title="Resources"
        description="Articles, insights, and frameworks on emotional intelligence, identity, leadership, and mental health — curated for men on a journey toward informed masculinity."
        path="/resources"
      />
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">Resources</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Insights, articles, and frameworks to support your journey toward informed masculinity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <motion.div 
              key={i}
              initial="hidden" 
              animate="visible" 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } } }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border/50 flex flex-col group"
            >
              <div className="p-8 flex flex-col h-full">
                <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">
                  {article.category}
                </span>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {article.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8 flex-1">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                  <div className="flex items-center text-sm text-muted-foreground font-medium">
                    <Clock size={16} className="mr-2" />
                    {article.time}
                  </div>
                  <span className="text-primary font-semibold flex items-center group-hover:underline">
                    Read <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
