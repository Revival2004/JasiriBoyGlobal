import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-full bg-background pt-12 pb-24">
      <SEO
        title="Our Story"
        description="For too long the boy child has been left to figure life out alone. JasiriBoy Foundation exists to change that — stepping into the gap through mentorship and guided masculinity."
        path="/about"
      />
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">Our Story</h1>
          <div className="w-24 h-1 bg-accent mb-8"></div>
        </motion.div>

        <article className="prose prose-lg prose-headings:font-serif prose-p:text-muted-foreground prose-p:leading-relaxed max-w-none text-lg">
          <p>For a long time, the boy child has been left to figure life out on his own.</p>
          <p>Not because society openly rejected him, but because it quietly assumed he would "just become a man." That assumption has cost generations.</p>
          <p>From a young age, boys are told what to be — strong, tough, providers, leaders — but rarely shown how to become those things in a healthy and balanced way. There is instruction without guidance, expectation without mentorship.</p>
          <p>And somewhere along the way, something breaks.</p>

          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p>Many boys grow up in environments where emotional expression is discouraged. Where asking questions is seen as weakness. Where pain is buried instead of understood. Where discipline exists without explanation, and correction happens without connection.</p>
              <p>Poor parenting does not always mean absence — sometimes it is presence without direction.</p>
              <p>A father may be there physically but unavailable emotionally.<br/>
              A mother may do her best, but lack the tools to raise a boy into a man.<br/>
              Some boys grow up without role models. Others grow up with role models who themselves were never guided.</p>

              <h3 className="text-2xl font-bold text-foreground mt-12 mb-6">So what happens?</h3>
              <p>Boys grow into men carrying confusion they cannot explain.<br/>
              They learn to suppress instead of process.<br/>
              They react instead of reflect.<br/>
              They lead without understanding themselves.</p>
              <p>And because no one ever taught them differently, they repeat what they know.</p>
              <p>That is how cycles are formed.</p>
              <p>A man raises his son the way he was raised.<br/>
              If he was never taught emotional intelligence, he passes down silence.<br/>
              If he was never shown healthy masculinity, he passes down pressure.<br/>
              If he was never guided, he struggles to guide.</p>
              <p>This is how generations inherit the same struggles, just in different forms.</p>

              <h3 className="text-2xl font-bold text-foreground mt-12 mb-6">The effects are visible everywhere:</h3>
              <ul className="list-disc pl-6 space-y-2 mb-8 text-muted-foreground">
                <li>Broken communication in families</li>
                <li>Emotional distance in relationships</li>
                <li>Pressure-driven decisions</li>
                <li>Identity struggles in young men</li>
                <li>Misuse of strength and authority</li>
              </ul>

              <p className="font-medium text-foreground text-xl border-l-4 border-accent pl-6 py-2 my-10">
                Not because men are inherently flawed — but because many were never properly formed.
              </p>

              <h3 className="text-3xl font-bold text-foreground mt-12 mb-6">JasiriBoy exists to change that story.</h3>
              <p>We are not here to blame parents or society. We are here to step into the gap that was left behind.</p>
              <p>We create spaces where men can slow down and understand themselves.<br/>
              Where conversations are honest, not performative.<br/>
              Where strength is refined, not suppressed.</p>
              <p>We recognize that many men are not failing because they are incapable — they are struggling because they lacked guidance, mentorship, and safe environments to grow.</p>
              <p>At JasiriBoy, we focus on rebuilding from the inside out.</p>

              <h3 className="text-2xl font-bold text-foreground mt-12 mb-6">We walk with men through:</h3>
              <ul className="list-disc pl-6 space-y-2 mb-8 text-muted-foreground">
                <li>Understanding their emotions instead of hiding them</li>
                <li>Discovering their identity instead of copying others</li>
                <li>Managing finances with discipline and clarity</li>
                <li>Building character, not just confidence</li>
                <li>Learning how to lead themselves before leading others</li>
                <li>Developing healthy relationships and communication</li>
              </ul>

              <p className="font-medium text-foreground text-xl border-l-4 border-primary pl-6 py-2 my-10">
                We believe masculinity is not the problem. The problem is when masculinity grows without direction.
              </p>

              <h3 className="text-2xl font-bold text-foreground mt-12 mb-6">When guided properly, a man becomes:</h3>
              <ul className="list-disc pl-6 space-y-2 mb-8 text-muted-foreground">
                <li>Stable in his decisions</li>
                <li>Clear in his identity</li>
                <li>Responsible in his actions</li>
                <li>Present in his relationships</li>
              </ul>

              <p>And when one man is formed well, it doesn't stop with him.</p>
              <p>He becomes a better father.<br/>A better partner.<br/>A better leader.</p>
              <p>And suddenly, the cycle begins to change.</p>

              <h3 className="text-3xl font-bold text-foreground mt-12 mb-6">JasiriBoy is about that change.</h3>
              <p>Not loud, not forced, not superficial — but real, steady, and intentional.</p>
              <p className="text-2xl font-serif text-primary mt-12">Because when you raise an informed man, you don't just impact one life. You reshape a generation.</p>
            </motion.div>
          )}
        </article>

        <button
          onClick={() => setExpanded(!expanded)}
          data-testid="button-read-more"
          className="mt-8 flex items-center gap-2 text-primary font-semibold text-base hover:text-primary/80 transition-colors group"
        >
          {expanded ? (
            <><ChevronUp size={20} className="group-hover:-translate-y-0.5 transition-transform" />Read Less</>
          ) : (
            <><ChevronDown size={20} className="group-hover:translate-y-0.5 transition-transform" />Read More</>
          )}
        </button>

        {/* Vision, Mission, Values */}
        <div className="mt-24 pt-16 border-t border-border grid md:grid-cols-2 gap-12">
          <div>
            <h4 className="text-xl font-serif font-bold text-accent mb-4 uppercase tracking-widest text-sm">Vision</h4>
            <p className="text-lg text-foreground font-medium leading-relaxed">
              To raise a generation of self-aware, responsible, and emotionally intelligent men who positively impact families and society.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-serif font-bold text-accent mb-4 uppercase tracking-widest text-sm">Mission</h4>
            <p className="text-lg text-foreground font-medium leading-relaxed">
              To empower men holistically through mentorship, coaching, and life skills development.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-white p-10 rounded-2xl shadow-sm border border-border/50">
          <h4 className="text-2xl font-serif font-bold text-foreground mb-8 text-center">Core Values</h4>
          <div className="flex flex-wrap justify-center gap-4">
            {["Responsibility", "Emotional Intelligence", "Identity & Self-Awareness", "Integrity", "Mentorship & Brotherhood", "Legacy"].map((value, i) => (
              <span key={i} className="px-6 py-3 bg-secondary/30 text-primary font-medium rounded-full border border-primary/20">
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
