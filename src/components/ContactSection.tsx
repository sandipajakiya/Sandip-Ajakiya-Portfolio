import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Phone, Github, Linkedin, ArrowUpRight, Send, Loader2 } from 'lucide-react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import emailjs from '@emailjs/browser';
import { toast } from "sonner";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

const links = [
  { icon: Mail, label: 'Email', value: 'sandipajakiya333@gmail.com', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=sandipajakiya333@gmail.com' },
  { icon: Phone, label: 'WhatsApp', value: '+91 90164 02617', href: 'https://wa.me/919016402617' },
  { icon: Github, label: 'GitHub', value: 'github.com/sandipajakiya', href: 'https://github.com/sandipajakiya' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/sandip-ajakiya-3685a6245', href: 'https://www.linkedin.com/in/sandip-ajakiya-3685a6245/' },
];

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    try {
      await emailjs.send(
        'service_4f4c6mp',
        'template_gyzwqqs',
        {
          from_name: values.name,
          reply_to: values.email,
          message: values.message,
        },
        'qHOUei930wgjUgXqI'
      );

      toast.success("Message sent successfully!", {
        description: "I'll get back to you as soon as possible.",
      });
      form.reset();
    } catch (error) {
      console.error("Email API Error:", error);
      toast.error("Failed to send message.", {
        description: "Something went wrong. Please try again or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section-container pb-32" aria-label="Contact" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
      >
        <div className="text-center mb-16">
          <p className="font-mono text-sm text-primary mb-2 tracking-widest uppercase">06 / Contact</p>
          <motion.h2
            className="section-title mb-4 flex justify-center flex-wrap gap-x-2"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                }
              }
            }}
          >
            {Array.from("Let's ").map((letter, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                className={letter === " " ? "w-2" : "inline-block"}
              >
                {letter}
              </motion.span>
            ))}
            <span className="gradient-text ml-2 flex">
              {Array.from("connect").map((letter, i) => (
                <motion.span
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 30, rotateZ: -10 }, visible: { opacity: 1, y: 0, rotateZ: 0 } }}
                  transition={{ type: "spring", bounce: 0.6 }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </motion.h2>
          <p className="section-subtitle mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          {/* Contact Info */}
          <div className="lg:col-span-5 flex flex-col h-full">
            <h3 className="text-3xl font-bold mb-8">Get in touch</h3>
            <div className="flex flex-col gap-4 flex-1">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-5 flex items-center gap-4 group text-left cursor-pointer flex-1"
                  aria-label={`${link.label}: ${link.value}`}
                >
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <link.icon className="text-primary shrink-0" size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{link.label}</p>
                    <p className="text-foreground text-sm font-medium truncate mt-1">{link.value}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 h-full">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden h-full flex flex-col"
            >
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                <Send size={120} />
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10 flex flex-col flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-xs uppercase tracking-wider">Your Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-background/50 border-white/10 focus:border-primary/50 transition-all h-12" {...field} />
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
                          <FormLabel className="font-mono text-xs uppercase tracking-wider">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" className="bg-background/50 border-white/10 focus:border-primary/50 transition-all h-12" {...field} />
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
                      <FormItem className="flex-1 flex flex-col">
                        <FormLabel className="font-mono text-xs uppercase tracking-wider">Your Message</FormLabel>
                        <FormControl className="flex-1">
                          <Textarea
                            placeholder="Tell me about your project..."
                            className="bg-background/50 border-white/10 focus:border-primary/50 transition-all min-h-[150px] resize-none h-full"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl transition-all shadow-[0_0_20px_hsl(187,100%,45%/0.2)] hover:shadow-[0_0_30px_hsl(187,100%,45%/0.4)] group"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>

        <p className="mt-24 text-muted-foreground text-sm font-mono text-center">
          © {new Date().getFullYear()} Sandip Ajakiya. Built with passion & precision.
        </p>
      </motion.div>
    </section>
  );
};

export default ContactSection;
