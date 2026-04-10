import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Compass, Heart, Shield, Users } from "lucide-react";
import heroImg from "@/assets/hero.png";
import { SEO } from "@/components/seo";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function Home() {
  return (
    <div className="w-full">
      <SEO
        title="Raising Informed Masculinity"
        description="JasiriBoy Foundation — a movement dedicated to raising informed, emotionally aware, and purpose-driven men through mentorship, coaching, and life skills in Kenya."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-background pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 tracking-wide uppercase">
              Raising Informed Masculinity
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-serif text-foreground leading-tight mb-6">
              Quiet <span className="text-primary italic">Strength.</span><br/>Real <span className="text-accent italic">Purpose.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              JasiriBoy is a movement to raise informed, emotionally aware, and purpose-driven men who can build strong families and stable communities.
            </p>
            <blockquote className="border-l-4 border-primary pl-6 py-2 mb-10 text-lg italic text-foreground/80 font-serif">
              "As he thinketh in his heart, so is he." <br/>
              <span className="text-sm font-sans font-semibold text-muted-foreground block mt-2">— Proverbs 23:7</span>
            </blockquote>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-14 text-lg">
                <Link href="/contact" data-testid="button-hero-join">Join the Movement</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-border hover:bg-secondary/50 font-semibold px-8 h-14 text-lg">
                <Link href="/contact" data-testid="button-hero-contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img src={heroImg} alt="Mentor and young man" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">The cycle stops here.</h2>
            <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-left">
              <p>
                For a long time, the boy child has been left to figure life out on his own. Not because society openly rejected him, but because it quietly assumed he would "just become a man." That assumption has cost generations.
              </p>
              <p>
                From a young age, boys are told what to be — strong, tough, providers, leaders — but rarely shown how to become those things in a healthy and balanced way. There is instruction without guidance, expectation without mentorship.
              </p>
              <p>
                JasiriBoy exists to change that story. We are not here to blame parents or society. We are here to step into the gap that was left behind.
              </p>
            </div>
            <div className="mt-12">
              <Button asChild variant="link" className="text-primary text-lg font-semibold h-auto p-0 group">
                <Link href="/about" className="flex items-center gap-2">
                  Read our full story <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Do Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">How We Build Men</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We focus on rebuilding from the inside out through structured mentorship and honest conversations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Heart, title: "Emotional Intelligence", desc: "Understanding emotions instead of hiding them. Processing pain instead of burying it." },
              { icon: Compass, title: "Identity & Awareness", desc: "Discovering true identity and self-worth instead of copying societal performative expectations." },
              { icon: Shield, title: "Character & Discipline", desc: "Building internal strength, integrity, and personal discipline for a stable life." }
            ].map((item, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } } }} className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 text-center">
                <div className="w-16 h-16 mx-auto bg-secondary rounded-full flex items-center justify-center mb-6 text-primary">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-serif font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8">
              <Link href="/what-we-do">See all focus areas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20"></div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Ready to step in?</h2>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Because when you raise an informed man, you don't just impact one life. You reshape a generation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-white/90 font-bold px-10 h-16 text-lg shadow-xl">
              <Link href="/contact">Join as a Mentee</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/30 text-white hover:bg-white/10 font-bold px-10 h-16 text-lg">
              <Link href="/partners">Partner With Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
