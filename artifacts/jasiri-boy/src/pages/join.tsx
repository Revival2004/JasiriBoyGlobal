import { SEO } from "@/components/seo";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Users, CheckCircle2 } from "lucide-react";

const API_URL = `${window.location.origin}/api`;

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  age: z.coerce.number().min(10, "Must be at least 10 years old").max(120, "Please enter a valid age"),
  location: z.string().min(2, "Please enter your location"),
});

type FormValues = z.infer<typeof formSchema>;

function AnimatedCounter({ value }: { value: number }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    if (value === 0) return;
    const duration = 1200;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayed(value);
        clearInterval(timer);
      } else {
        setDisplayed(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayed.toLocaleString()}</span>;
}

export function Join() {
  const { toast } = useToast();
  const [memberCount, setMemberCount] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "", age: undefined as unknown as number, location: "" },
  });

  useEffect(() => {
    fetch(`${API_URL}/members/count`)
      .then((r) => r.json())
      .then((d) => setMemberCount(d.totalMembers ?? 0))
      .catch(() => setMemberCount(0));
  }, []);

  async function onSubmit(data: FormValues) {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/members`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      setMemberCount(json.totalMembers);
      setSubmitted(true);
      form.reset();
    } catch {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full bg-background pt-12 pb-24">
      <SEO
        title="Join the Movement"
        description="Join JasiriBoy Foundation and become part of a growing community of men committed to growth, accountability, and informed masculinity. Register today."
        path="/join"
      />
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">Join the Movement</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Be part of a generation of men who are informed, emotionally grounded, and purpose-driven.
          </p>
        </motion.div>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-16"
        >
          <div className="bg-primary text-primary-foreground rounded-3xl px-16 py-10 text-center shadow-lg">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Users size={32} />
              <span className="text-lg font-medium tracking-wide uppercase opacity-80">Members Strong</span>
            </div>
            <div className="text-7xl md:text-8xl font-serif font-bold">
              {memberCount === null ? (
                <span className="text-5xl opacity-50">...</span>
              ) : (
                <AnimatedCounter value={memberCount} />
              )}
            </div>
          </div>
        </motion.div>

        {/* Form or Success */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-border/50 rounded-3xl p-12 text-center shadow-sm"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} className="text-primary" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Welcome to the Movement!</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  You have been added to the JasiriBoy Foundation. We'll be in touch soon.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="rounded-full px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Register Another
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white border border-border/50 rounded-3xl p-8 md:p-12 shadow-sm"
              >
                <h2 className="text-2xl font-serif font-bold text-foreground mb-8">Sign up today</h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="07XX XXX XXX" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="age"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Age</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="25" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} value={field.value || ""} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Location</FormLabel>
                            <FormControl>
                              <Input placeholder="Nairobi, Kenya" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 text-lg mt-2"
                    >
                      {loading ? "Joining..." : "Join the Movement"}
                    </Button>
                  </form>
                </Form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
