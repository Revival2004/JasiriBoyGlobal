import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import { Heart, Compass, Shield, Users, BookOpen, Target, Home } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function WhatWeDo() {
  const focusAreas = [
    {
      icon: Heart,
      title: "Emotional Intelligence Training",
      desc: "We teach men how to understand, process, and express their emotions healthily. Moving away from suppression and towards constructive emotional awareness."
    },
    {
      icon: Target,
      title: "Self-Identity & Awareness",
      desc: "Helping young men discover who they truly are, separate from societal expectations and pressures. Building a strong internal foundation."
    },
    {
      icon: Compass,
      title: "Financial Literacy & Responsibility",
      desc: "Practical guidance on managing money, building discipline, and understanding the responsibility of provision without letting it define one's worth."
    },
    {
      icon: Shield,
      title: "Leadership & Character Development",
      desc: "True leadership starts with self-leadership. We focus on integrity, personal discipline, and building a character that can withstand life's pressures."
    },
    {
      icon: Users,
      title: "Relationship Intelligence",
      desc: "Navigating friendships, romantic partnerships, and family dynamics with empathy, communication, and clear boundaries."
    },
    {
      icon: BookOpen,
      title: "Personal Discipline & Growth",
      desc: "Cultivating habits that lead to continuous improvement. Learning to be consistent, reliable, and grounded in one's pursuits."
    },
    {
      icon: Home,
      title: "Insistence on Good Parenting",
      desc: "We champion intentional, present, and emotionally available parenting. Because a well-raised child begins with a well-formed parent — and the cycle of change starts at home."
    }
  ];

  return (
    <div className="w-full bg-background pt-12 pb-24">
      <SEO
        title="What We Do"
        description="From emotional intelligence to financial discipline, identity, parenting, and leadership — discover the 7 pillars JasiriBoy Foundation uses to form purpose-driven men."
        path="/what-we-do"
      />
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">What We Do</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our approach is holistic. We address the mind, the character, and the practical skills necessary for a well-formed life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {focusAreas.map((area, i) => (
            <motion.div 
              key={i} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } } }} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <area.icon size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">{area.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{area.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeIn}
          className="bg-primary text-primary-foreground rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Beyond the Curriculum</h2>
            <p className="text-xl text-primary-foreground/90 mb-10 leading-relaxed">
              Information alone is not enough. We facilitate transformation through active community engagement, mentorship forums, and ongoing peer support programs.
            </p>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-bold rounded-full px-8 h-14">
              <Link href="/contact">Join the Program</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
