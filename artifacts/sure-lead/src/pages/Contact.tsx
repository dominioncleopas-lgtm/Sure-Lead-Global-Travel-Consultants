import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useCreateLead } from "@workspace/api-client-react";
import { MapPin, Mail, Phone, MessageCircle, Check, Send, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const WHATSAPP_NUMBER = "2347036835524";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const formSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(7, "Phone number is required"),
  interest: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

const SERVICES = [
  "University Admissions",
  "Scholarship Hunting",
  "Student Visa Guidance",
  "Visit / Visitor Visa",
  "Study Loan Assistance",
  "International Internships",
  "Pre-Departure Support",
  "General Enquiry",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export function Contact() {
  const { toast } = useToast();
  const createLead = useCreateLead();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", interest: "", message: "" },
    mode: "onTouched",
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createLead.mutate(
      {
        data: {
          name: values.name,
          email: values.email,
          phone: values.phone,
          interest: values.interest,
          source: "contact_form",
        },
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          form.reset();
        },
        onError: () => {
          toast({
            title: "Something went wrong",
            description: "Please try again or reach us directly on WhatsApp.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] text-white pt-32 pb-28">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full filter blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p variants={fadeUp} className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">
              Get in Touch
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-bold font-poppins mb-6 leading-tight">
              We're Here to Help
            </motion.h1>
            <motion.p variants={fadeUp} className="text-blue-100 text-xl leading-relaxed">
              Send us a message, give us a call, or walk into our office. Our team is ready to help you take the next step.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="container mx-auto px-4 max-w-5xl -mt-12 relative z-10 mb-2">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {/* Address */}
          <motion.div variants={fadeUp} className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100 flex gap-4 items-start hover-lift">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] flex items-center justify-center flex-shrink-0 shadow-md">
              <MapPin size={22} className="text-white" />
            </div>
            <div>
              <p className="font-bold font-poppins text-[#0A3D91] mb-1">Office Address</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Sure Lead Global Travel Consultants<br />
                Solanke Avenue, Ikeja<br />
                Lagos, Nigeria
              </p>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div variants={fadeUp} className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100 flex gap-4 items-start hover-lift">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4A017] to-[#FBBF24] flex items-center justify-center flex-shrink-0 shadow-md">
              <Mail size={22} className="text-white" />
            </div>
            <div>
              <p className="font-bold font-poppins text-[#0A3D91] mb-1">Email Us</p>
              <a
                href="mailto:Info@sureleadglobal.com"
                className="text-secondary font-semibold text-sm hover:text-[#0A3D91] transition-colors break-all"
              >
                Info@sureleadglobal.com
              </a>
              <p className="text-gray-500 text-xs mt-1">We reply within 24 hours</p>
            </div>
          </motion.div>

          {/* WhatsApp / Call */}
          <motion.div variants={fadeUp} className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100 flex gap-4 items-start hover-lift">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center flex-shrink-0 shadow-md">
              <MessageCircle size={22} className="text-white" />
            </div>
            <div>
              <p className="font-bold font-poppins text-[#0A3D91] mb-1">WhatsApp / Call</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22C55E] font-semibold text-sm hover:underline"
              >
                +234 703 683 5524
              </a>
              <p className="text-gray-500 text-xs mt-1">Available Mon – Sat, 8am – 7pm</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Main Content: Form + Map */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 text-center h-full flex flex-col items-center justify-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                      <Check size={40} className="text-green-600" strokeWidth={2.5} />
                    </div>
                    <h3 className="text-3xl font-bold font-poppins text-[#0A3D91] mb-3">Message Received!</h3>
                    <p className="text-gray-500 mb-8 max-w-sm mx-auto text-lg leading-relaxed">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setSubmitted(false)}
                        className="rounded-full border-gray-200 px-6"
                      >
                        Send Another Message
                      </Button>
                      <Button asChild className="rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white gap-2 px-6">
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                          <MessageCircle size={16} /> Chat on WhatsApp
                        </a>
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100"
                  >
                    <div className="mb-8">
                      <h2 className="text-3xl font-bold font-poppins text-[#0A3D91] mb-2">Send Us a Message</h2>
                      <p className="text-gray-500">Fill the form and we'll be in touch shortly.</p>
                    </div>

                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid md:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Full Name</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="John Doe"
                                    className="h-12 rounded-xl bg-gray-50 border-gray-200 focus:border-[#0A3D91] focus:ring-[#0A3D91]/10"
                                    {...field}
                                  />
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
                                <FormLabel className="text-gray-700 font-medium">Email Address</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="h-12 rounded-xl bg-gray-50 border-gray-200 focus:border-[#0A3D91]"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Phone / WhatsApp</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="+234 700 000 0000"
                                    className="h-12 rounded-xl bg-gray-50 border-gray-200"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="interest"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Service of Interest</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-gray-200">
                                      <SelectValue placeholder="Select a service" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {SERVICES.map((s) => (
                                      <SelectItem key={s} value={s}>{s}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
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
                              <FormLabel className="text-gray-700 font-medium">Message <span className="text-gray-400 font-normal">(Optional)</span></FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us more about your situation, destination country, or any questions you have..."
                                  className="min-h-[120px] rounded-xl bg-gray-50 border-gray-200 resize-none"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          disabled={createLead.isPending}
                          className="w-full h-13 rounded-xl bg-gradient-to-r from-[#0A3D91] to-[#3B82F6] hover:opacity-90 text-white font-semibold text-base gap-2 shadow-lg shadow-blue-200"
                        >
                          {createLead.isPending ? (
                            "Sending..."
                          ) : (
                            <>
                              Send Message <Send size={18} />
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Panel */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* WhatsApp CTA */}
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="block bg-gradient-to-br from-[#22C55E] to-[#16A34A] rounded-3xl p-8 text-white shadow-lg shadow-green-200 hover-lift"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                    <MessageCircle size={30} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold font-poppins text-xl">Chat on WhatsApp</p>
                    <p className="text-green-100 text-sm">Fastest response</p>
                  </div>
                </div>
                <p className="text-green-50 text-sm leading-relaxed mb-5">
                  Get instant answers from our team. Most enquiries are answered within minutes during business hours.
                </p>
                <div className="flex items-center gap-2 font-bold text-lg">
                  +234 703 683 5524
                  <ArrowRight size={20} className="ml-auto" />
                </div>
              </motion.a>

              {/* Book Consultation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-[#0A3D91] to-[#1E40AF] rounded-3xl p-8 text-white shadow-lg shadow-blue-200 hover-lift"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Clock size={28} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold font-poppins text-xl">Book a Consultation</p>
                    <p className="text-blue-200 text-sm">Free, 30 minutes</p>
                  </div>
                </div>
                <p className="text-blue-100 text-sm leading-relaxed mb-5">
                  Schedule a one-on-one session with an expert advisor who will map out your full pathway to studying abroad.
                </p>
                <Button asChild className="w-full bg-white text-[#0A3D91] hover:bg-white/90 rounded-xl font-semibold gap-2">
                  <Link href="/consultation">
                    Schedule Now <ArrowRight size={16} />
                  </Link>
                </Button>
              </motion.div>

              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100"
              >
                <h3 className="font-bold font-poppins text-[#0A3D91] mb-4 flex items-center gap-2">
                  <Clock size={18} /> Office Hours
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { day: "Monday – Friday", time: "8:00 am – 7:00 pm" },
                    { day: "Saturday", time: "9:00 am – 5:00 pm" },
                    { day: "Sunday", time: "Closed" },
                  ].map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-center">
                      <span className="text-gray-600">{day}</span>
                      <span className={`font-semibold ${time === "Closed" ? "text-red-400" : "text-[#0A3D91]"}`}>{time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-sm border border-gray-100 bg-white"
          >
            <div className="p-6 border-b border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] flex items-center justify-center">
                <MapPin size={18} className="text-white" />
              </div>
              <div>
                <p className="font-bold font-poppins text-[#0A3D91]">Our Office</p>
                <p className="text-gray-500 text-sm">Solanke Avenue, Ikeja, Lagos, Nigeria</p>
              </div>
              <a
                href="https://maps.google.com/?q=Solanke+Avenue+Ikeja+Lagos+Nigeria"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-[#0A3D91] text-sm font-semibold hover:text-secondary transition-colors flex items-center gap-1"
              >
                Open in Maps <ArrowRight size={14} />
              </a>
            </div>
            <iframe
              title="Sure Lead Global Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.2!2d3.3479!3d6.6018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b922c29bb4251%3A0xec3dde33b17fb5f6!2sSolanke+Ave%2C+Ikeja%2C+Lagos%2C+Nigeria!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
              width="100%"
              height="380"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gradient-to-r from-[#0A3D91] to-[#3B82F6] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-blue-200 text-sm font-semibold tracking-widest uppercase mb-3">Ready to begin?</p>
            <h2 className="text-3xl font-bold font-poppins mb-6">Your Future Starts with a Single Conversation</h2>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-8 py-4 rounded-full shadow-lg transition-all hover:scale-105 text-lg"
            >
              <MessageCircle size={22} /> Chat with Us on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
