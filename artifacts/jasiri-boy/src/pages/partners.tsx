import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import partnersImg from "@/assets/partners.png";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function Partners() {
  return (
    <div className="w-full bg-background pt-12 pb-24">
      <SEO
        title="Partner With Us"
        description="Partner with JasiriBoy Foundation — join churches, schools, mentors, and sponsors creating safe spaces and programs to raise informed, purpose-driven men."
        path="/partners"
      />
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-8">Partner With Us</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              We welcome collaboration with churches, schools, mentors, and sponsors who believe in raising strong and informed men.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              It takes a community to raise a man. By partnering with JasiriBoy, you help create safe spaces, fund essential programs, and expand our reach to more young men who need guidance.
            </p>
            <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 h-16 text-lg">
              <Link href="/contact">Partner With Us</Link>
            </Button>
          </div>
          
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-xl">
            <img src={partnersImg} alt="Group of men collaborating" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
