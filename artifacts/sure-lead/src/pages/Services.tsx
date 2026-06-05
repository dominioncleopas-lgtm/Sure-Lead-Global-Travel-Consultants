import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  GraduationCap, Landmark, Globe2, Briefcase, FileText, CreditCard,
  Plane, Users, CheckCircle2, ArrowRight, Star
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    icon: GraduationCap,
    title: "University Admissions",
    tag: "Most Popular",
    tagColor: "bg-[#0A3D91] text-white",
    description: "End-to-end admissions support for undergraduate, postgraduate, and professional programs at top universities worldwide. We handle everything from school selection to offer acceptance.",
    features: ["University shortlisting & matching", "Personal statement writing & review", "Application submission & tracking", "Interview preparation & coaching", "Offer negotiation & enrollment"],
    gradient: "from-[#0A3D91] to-[#3B82F6]",
  },
  {
    icon: Landmark,
    title: "Scholarship Hunting",
    tag: "High Value",
    tagColor: "bg-secondary text-white",
    description: "We identify fully-funded, partial, government, and university-specific scholarships that match your profile — and coach you to win them.",
    features: ["Personalized scholarship matching", "Essay & SOP writing support", "Reference letter guidance", "Chevening, Commonwealth & Gates strategies", "Multiple simultaneous applications"],
    gradient: "from-[#D4A017] to-[#FBBF24]",
  },
  {
    icon: FileText,
    title: "Student Visa Guidance",
    tag: "High Success Rate",
    tagColor: "bg-[#22C55E] text-white",
    description: "Complete documentation, biometric assistance, and interview coaching for student visas to the UK, USA, Canada, Australia, Germany, France, Malaysia, Singapore, Dubai, and 20+ other partner destinations.",
    features: ["Document checklist & preparation", "Visa application form assistance", "Financial documentation advice", "Embassy interview coaching", "Re-application support if needed"],
    gradient: "from-[#6366F1] to-[#8B5CF6]",
  },
  {
    icon: Briefcase,
    title: "International Internships",
    tag: "Career Track",
    tagColor: "bg-[#6366F1] text-white",
    description: "Summer, graduate, and research internships at leading companies and institutions worldwide to build your global career profile before and after graduation.",
    features: ["Internship matching & applications", "CV & LinkedIn optimization", "Cover letter writing", "Company research & preparation", "Post-internship career coaching"],
    gradient: "from-[#3B82F6] to-[#6366F1]",
  },
  {
    icon: CreditCard,
    title: "Study Financing",
    tag: "Financial Aid",
    tagColor: "bg-amber-500 text-white",
    description: "Access to education loans, crowdfunding strategies, and work-study programs that make studying abroad financially achievable for students from all backgrounds.",
    features: ["Student loan applications", "Bank sponsorship letters", "Work-study program guidance", "Tuition payment planning", "Emergency bursary access"],
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: Plane,
    title: "Pre-Departure Support",
    tag: "Settlement",
    tagColor: "bg-emerald-600 text-white",
    description: "Comprehensive support to prepare you for life abroad — from accommodation search and airport transfers to health insurance and banking setup in your destination country.",
    features: ["Accommodation search assistance", "Airport pickup arrangement", "Health insurance setup", "Local bank account guidance", "Orientation & peer network access"],
    gradient: "from-emerald-400 to-teal-500",
  },
];

const process = [
  { step: "01", title: "Free Consultation", desc: "Book a 30-minute call with an expert advisor to discuss your goals, academic background, and target destinations." },
  { step: "02", title: "Profile Assessment", desc: "We evaluate your qualifications, budget, and preferences to create a personalized pathway and shortlist of target programs." },
  { step: "03", title: "Application Strategy", desc: "Your advisor builds a tailored action plan covering universities, scholarships, timeline, and all required documents." },
  { step: "04", title: "Application Execution", desc: "We guide you through every submission — applications, essays, references, and financial documentation." },
  { step: "05", title: "Visa & Departure", desc: "After your offer arrives, we handle visa applications, pre-departure briefings, and help you settle into your new country." },
];

export function Services() {
  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] text-white pt-32 pb-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full filter blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p variants={fadeUp} className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">What We Do</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-bold font-poppins mb-6 leading-tight">
              At Sure Lead global, we make your international education dreams a reality.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-blue-100 text-xl leading-relaxed max-w-3xl mx-auto">
              From selecting the right university to landing in your new country — SURE LEAD GLOBAL proides step by step support for your international education journey.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} variants={fadeUp} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover-lift group flex flex-col">
                  <div className={`h-2 bg-gradient-to-r ${service.gradient}`} />
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <Icon size={26} className="text-white" />
                      </div>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${service.tagColor}`}>{service.tag}</span>
                    </div>
                    <h3 className="text-2xl font-bold font-poppins text-[#0A3D91] mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                    <ul className="space-y-2 mb-8 flex-1">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 size={16} className="text-[#22C55E] flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="outline" className="w-full rounded-xl border-[#0A3D91]/20 text-[#0A3D91] hover:bg-[#0A3D91] hover:text-white transition-all duration-300 gap-2">
                      <Link href="/consultation">Get Started <ArrowRight size={16} /></Link>
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">How It Works</p>
            <h2 className="text-4xl font-bold font-poppins text-[#0A3D91]">Your Journey with SURE LEAD</h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-6">
            {process.map((step, i) => (
              <motion.div key={step.step} variants={fadeUp} className="flex gap-8 items-start group">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform duration-300">
                  <span className="text-white font-bold text-lg font-poppins">{step.step}</span>
                </div>
                <div className="flex-1 bg-[#F8FAFC] rounded-2xl p-6 border border-gray-100">
                  <h3 className="text-xl font-bold font-poppins text-[#0A3D91] mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute left-8 mt-16 w-0.5 h-6 bg-gray-200" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-16 bg-gradient-to-r from-[#0A3D91] to-[#3B82F6] text-white">
        <div className="container mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "1,250+", label: "Students Admitted" },
              { value: "340+", label: "Scholarships Secured" },
              { value: "45+", label: "Countries" },
              { value: "200+", label: "Partner Universities" },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <p className="text-4xl font-bold font-poppins text-secondary mb-2">{stat.value}</p>
                <p className="text-blue-100">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex justify-center gap-1 mb-6">
              {[1,2,3,4,5].map((i) => <Star key={i} size={24} className="fill-secondary text-secondary" />)}
            </div>
            <blockquote className="text-2xl md:text-3xl font-medium text-gray-800 font-poppins leading-relaxed mb-8 italic">
              "SURE LEAD transformed my entire future. From application to landing in London, they handled everything. I am now studying at Imperial College on a full scholarship."
            </blockquote>
            <p className="text-[#0A3D91] font-bold">Amara Diallo</p>
            <p className="text-gray-500 text-sm">MSc Development Economics, University of Oxford</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Users size={48} className="text-secondary mx-auto mb-6" />
            <h2 className="text-4xl font-bold font-poppins mb-4">Start Your Journey Today</h2>
            <p className="text-gray-300 text-xl mb-10">Book a free consultation and let our experts build your personalized pathway to a world-class education.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="bg-gradient-to-r from-[#D4A017] to-[#FBBF24] text-white hover:opacity-90 rounded-full px-8 gap-2 font-semibold">
                <Link href="/consultation">Book Free Consultation <ArrowRight size={18} /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/30 text-white hover:bg-white/10 rounded-full px-8">
                <Link href="/opportunities">View Opportunities</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
