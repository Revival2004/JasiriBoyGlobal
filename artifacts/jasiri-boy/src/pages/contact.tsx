import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail } from "lucide-react";
import event1Img from "@assets/image_1775181737345.png";
import event1Img2 from "@assets/image_1775184463189.png";
import revivalImg from "../assets/revival_clean.png";
import charlesImg from "@assets/image_1775179933815.png";
import geoffreyImg from "../assets/geoffrey_clean.png";
import francisImg from "@assets/WhatsApp_Image_2026-04-03_at_4.42.02_AM_1775180964045.jpeg";
import titusImg from "../assets/titus_clean.png";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.coerce.number().min(10, "Valid age is required").max(120),
  phone: z.string().min(8, "Valid phone number is required"),
  email: z.string().email("Valid email is required").or(z.literal("")),
  message: z.string().min(10, "Please provide a more detailed message"),
});

type FormValues = z.infer<typeof formSchema>;

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function Contact() {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: undefined,
      phone: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: FormValues) {
    console.log("Form submitted:", data);
    toast({
      title: "Message Received",
      description: "Thank you for reaching out. We will get back to you shortly.",
    });
    form.reset();
  }

  return (
    <div className="w-full bg-background pt-12 pb-24">
      <SEO
        title="Contact Us"
        description="Get in touch with JasiriBoy Foundation. Call us on 0713 289 710 or 0798 756 495, or send us a message to join the movement or partner with us."
        path="/contact"
      />
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">Contact Us</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Whether you want to join as a mentee, partner with us, or simply learn more, we're here to talk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 lg:gap-24">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="md:col-span-2">
            <div className="bg-primary text-primary-foreground p-10 rounded-3xl h-full">
              <h3 className="text-3xl font-serif font-bold mb-8">Get in Touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Call or WhatsApp</h4>
                    <p className="text-primary-foreground/80 text-lg">0713 289 710</p>
                    <p className="text-primary-foreground/80 text-lg">0798 756 495</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-primary-foreground/80 text-lg">revivalthuranira@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="md:col-span-3 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-border/50">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Send us a message</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base text-foreground font-medium">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base text-foreground font-medium">Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="25" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} value={field.value || ''} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base text-foreground font-medium">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="07XX XXX XXX" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base text-foreground font-medium">Email (Optional)</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" className="h-12 bg-muted border-transparent focus-visible:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base text-foreground font-medium">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="How can we help you?" 
                          className="min-h-[150px] resize-none bg-muted border-transparent focus-visible:border-primary" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 text-lg mt-4">
                  Send Message
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>

        {/* Key Leaders */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          className="mt-24 pt-16 border-t border-border"
        >
          <h2 className="text-4xl font-serif font-bold text-foreground mb-3">Key Leaders</h2>
          <div className="w-16 h-1 bg-accent mb-12"></div>

          <div className="flex flex-wrap gap-10">
            {/* Revival Thuranira */}
            <div className="flex flex-col items-center text-center">
              <div className="w-48 h-48 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-lg mb-5">
                <img
                  src={revivalImg}
                  alt="Revival Thuranira"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground tracking-wide uppercase">Revival Thuranira</h3>
            </div>

            {/* Charles Mwenda */}
            <div className="flex flex-col items-center text-center">
              <div className="w-48 h-48 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-lg mb-5">
                <img
                  src={charlesImg}
                  alt="Charles Mwenda"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground tracking-wide uppercase">Charles Mwenda</h3>
            </div>

            {/* Geoffrey Mwingirwa */}
            <div className="flex flex-col items-center text-center">
              <div className="w-48 h-48 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-lg mb-5">
                <img
                  src={geoffreyImg}
                  alt="Geoffrey Mwingirwa"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground tracking-wide uppercase">Geoffrey Mwingirwa</h3>
            </div>

            {/* Pst Francis Kirimi — larger */}
            <div className="flex flex-col items-center text-center">
              <div className="w-64 h-64 rounded-full overflow-hidden ring-4 ring-accent/60 shadow-xl mb-5">
                <img
                  src={francisImg}
                  alt="Pst Francis Kirimi"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground tracking-wide uppercase">Pst Francis Kirimi</h3>
            </div>

            {/* Chief / Pastor Titus Thiaine — larger */}
            <div className="flex flex-col items-center text-center">
              <div className="w-64 h-64 rounded-full overflow-hidden ring-4 ring-accent/60 shadow-xl mb-5">
                <img
                  src={titusImg}
                  alt="Chief/Pastor Titus Thiaine"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground tracking-wide uppercase">Chief/Pastor Titus Thiaine</h3>
            </div>
          </div>
        </motion.div>

        {/* Recent Events */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          className="mt-24 pt-16 border-t border-border"
        >
          <h2 className="text-4xl font-serif font-bold text-foreground mb-3">Recent Events</h2>
          <div className="w-16 h-1 bg-accent mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Event 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border/50">
              <div className="grid grid-cols-2 h-56">
                <div className="overflow-hidden">
                  <img
                    src={event1Img}
                    alt="Man2Man Talk — JasiriBoy101"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden">
                  <img
                    src={event1Img2}
                    alt="Man2Man Talk — JasiriBoy101 group photo"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold tracking-widest text-accent uppercase mb-1">Event 1 — JASIRIBOY101</p>
                <h3 className="text-xl font-serif font-bold text-foreground mb-1">Man2Man Talk</h3>
                <p className="text-sm text-muted-foreground mb-4">26th April 2025</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  Our first event — a candid conversation among men on breaking toxic stereotypes, emotional intelligence, and resilience.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Graced by <span className="font-semibold text-foreground">Pastor Titus</span>, <span className="font-semibold text-foreground">Pastor Francis Kirimi</span>, and <span className="font-semibold text-foreground">Mwalimu Julius Akuyuu</span>.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          className="mt-24 pt-16 border-t border-border"
        >
          <h2 className="text-4xl font-serif font-bold text-foreground mb-3">Upcoming Events</h2>
          <div className="w-16 h-1 bg-accent mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* JASIRIBOY002 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border/50 relative">
              {/* Coming Soon banner */}
              <div className="bg-primary text-primary-foreground text-xs font-bold tracking-widest uppercase px-4 py-2 text-center">
                Coming Soon
              </div>
              <div className="p-8 flex flex-col gap-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-accent uppercase mb-2">Event 2 — JASIRIBOY002</p>
                  <h3 className="text-2xl font-serif font-bold text-foreground leading-tight">Surviving the Pressure</h3>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-secondary/40 rounded-xl px-5 py-4 text-center">
                    <p className="text-3xl font-bold text-primary leading-none">25</p>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mt-1">Apr</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">April 25, 2026</p>
                    <p className="text-sm text-muted-foreground">Stay tuned for more details</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  The next JasiriBoy event — a deep, honest conversation about the pressures men face and how to navigate them with strength and clarity.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
