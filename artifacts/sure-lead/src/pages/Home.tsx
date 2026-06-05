import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useGetSiteStats, getGetSiteStatsQueryKey, useListTestimonials, getListTestimonialsQueryKey } from "@workspace/api-client-react";
import { ChevronRight, Globe2, GraduationCap, Award, BookOpen, Clock, ArrowRight, MapPin } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';

const COUNTRIES = [
  { name: "USA", flag: "🇺🇸" },
  { name: "Canada", flag: "🇨🇦" },
  { name: "UK", flag: "🇬🇧" },
  { name: "Australia", flag: "🇦🇺" },
  { name: "New Zealand", flag: "🇳🇿" },
  { name: "Germany", flag: "🇩🇪" },
  { name: "France", flag: "🇫🇷" },
  { name: "Finland", flag: "🇫🇮" },
  { name: "Malta", flag: "🇲🇹" },
  { name: "Spain", flag: "🇪🇸" },
  { name: "Italy", flag: "🇮🇹" },
  { name: "Portugal", flag: "🇵🇹" },
  { name: "Hungary", flag: "🇭🇺" },
  { name: "Lithuania", flag: "🇱🇹" },
  { name: "Switzerland", flag: "🇨🇭" },
  { name: "Luxembourg", flag: "🇱🇺" },
  { name: "Croatia", flag: "🇭🇷" },
  { name: "Poland", flag: "🇵🇱" },
  { name: "Brazil", flag: "🇧🇷" },
  { name: "China", flag: "🇨🇳" },
  { name: "Japan", flag: "🇯🇵" },
  { name: "Cyprus", flag: "🇨🇾" },
  { name: "Dubai", flag: "🇦🇪" },
  { name: "Bulgaria", flag: "🇧🇬" },
  { name: "Singapore", flag: "🇸🇬" },
  { name: "Malaysia", flag: "🇲🇾" },
  { name: "Romania", flag: "🇷🇴" },
  { name: "Turkey", flag: "🇹🇷" },
  { name: "Mauritius", flag: "🇲🇺" },
];

function AnimatedCounter({ value, label }: { value: number; label: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="text-center p-8 bg-white/5 rounded-3xl backdrop-blur-md border border-white/10 glass-card hover-lift"
    >
      <h3 className="text-4xl md:text-6xl font-bold font-poppins mb-3 gradient-text-gold">
        {value}+
      </h3>
      <p className="text-blue-100 font-medium text-lg tracking-wide">{label}</p>
    </motion.div>
  );
}

export function Home() {
  const { data: stats } = useGetSiteStats({
    query: { queryKey: getGetSiteStatsQueryKey() }
  });
  
  const { data: testimonials } = useListTestimonials({ featured: true }, {
    query: { queryKey: getListTestimonialsQueryKey({ featured: true }) }
  });

  const [emblaRef] = useEmblaCarousel({ loop: true });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center bg-[#0A3D91]">
        {/* Floating gradient blobs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/2 w-[500px] h-[500px] bg-secondary/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-4000"></div>
        
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8 text-blue-100 font-medium"
          >
            <span className="flex h-2 w-2 rounded-full bg-green-400"></span>
            Admissions Open for 2026/2027
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold font-poppins mb-6 leading-[1.1] text-white"
          >
            Sure Lead Global<br />
            <span className="gradient-text-gold">Travel</span> Consultants
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-blue-100/90 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
          >
            We specialize in guiding students, professionals, and aspiring migrants through verified processes that make relocation, admissions and international opportunities easier, faster and more accessible.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-10 py-7 rounded-2xl shadow-[0_0_40px_rgba(212,160,23,0.4)] transition-all hover:scale-105" asChild>
              <Link href="/consultation">Book a Free Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10 hover:text-white text-lg px-10 py-7 rounded-2xl backdrop-blur-sm transition-all hover:scale-105" asChild>
              <Link href="/opportunities">Explore Opportunities</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Trust/Partner Bar */}
      <div className="bg-white py-10 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">Trusted by students at leading institutions globally</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-xl font-bold font-poppins text-gray-800">Oxford</span>
            <span className="text-xl font-bold font-poppins text-gray-800">Harvard</span>
            <span className="text-xl font-bold font-poppins text-gray-800">Cambridge</span>
            <span className="text-xl font-bold font-poppins text-gray-800">Stanford</span>
            <span className="text-xl font-bold font-poppins text-gray-800">Toronto</span>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedCounter value={stats?.studentsAdmitted || 5000} label="Students Admitted" />
            <AnimatedCounter value={stats?.scholarshipsSecured || 1500} label="Scholarships Secured" />
            <AnimatedCounter value={stats?.countriesServed || 25} label="Countries Served" />
            <AnimatedCounter value={stats?.partnerInstitutions || 300} label="Partner Institutions" />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold font-poppins text-primary mb-6"
            >
              Comprehensive Guidance
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              From selecting the right course to securing full funding and visas, we provide end-to-end support.
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: GraduationCap, title: "University Admissions", desc: "Expert guidance for undergraduate and postgraduate applications to top global universities." },
              { icon: Award, title: "Scholarship Support", desc: "Identify and apply for fully funded, partial, and government scholarships globally." },
              { icon: Globe2, title: "Visa Processing", desc: "Comprehensive support for documentation, interview preparation, and compliance." }
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-gray-50 p-10 rounded-[2rem] border border-gray-100 hover-lift group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-bl-[100px] -z-10 transition-transform group-hover:scale-150"></div>
                  <div className="w-16 h-16 premium-gradient-bg rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-500">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 font-poppins">{service.title}</h3>
                  <p className="text-gray-600 mb-8 leading-relaxed text-lg">{service.desc}</p>
                  <Link href="/services" className="text-primary font-semibold hover:text-secondary transition-colors inline-flex items-center gap-2 group/link">
                    Learn More 
                    <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Countries */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-[#0A3D91]/8 text-[#0A3D91] px-4 py-2 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
              <MapPin size={14} />
              Our Reach
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-poppins text-[#0A3D91] mb-4">
              29 Countries & Counting
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              We have active university partnerships across every major destination for international education.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3"
          >
            {COUNTRIES.map((country) => (
              <motion.div
                key={country.name}
                variants={{
                  hidden: { opacity: 0, scale: 0.85 },
                  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } }
                }}
                whileHover={{ y: -4, scale: 1.06 }}
                className="bg-white rounded-2xl p-3 flex flex-col items-center gap-2 border border-gray-100 shadow-sm cursor-default group"
              >
                <span className="text-3xl leading-none">{country.flag}</span>
                <span className="text-[11px] font-semibold text-gray-600 text-center leading-tight group-hover:text-[#0A3D91] transition-colors">
                  {country.name}
                </span>
              </motion.div>
            ))}

            {/* "More coming" card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.85 },
                show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } }
              }}
              className="bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] rounded-2xl p-3 flex flex-col items-center justify-center gap-1 shadow-md"
            >
              <span className="text-2xl leading-none">🌍</span>
              <span className="text-[10px] font-bold text-white text-center leading-tight">& more soon</span>
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center text-gray-500 text-sm mt-8"
          >
            Don't see your destination?{" "}
            <Link href="/consultation" className="text-[#0A3D91] font-semibold underline underline-offset-2 hover:text-secondary transition-colors">
              Reach out — we're growing.
            </Link>
          </motion.p>
        </div>
      </section>

      {/* Testimonials Carousel */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-32 bg-gray-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">Success Stories</h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">Join thousands of students who have transformed their lives.</p>
            </div>
            
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6 py-4">
                {testimonials.map((testimonial, i) => (
                  <div key={i} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-6 first:pl-0">
                    <div className="bg-white/10 p-10 rounded-[2rem] border border-white/10 backdrop-blur-md h-full flex flex-col hover-lift">
                      <div className="flex gap-1 text-secondary mb-8">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-gray-300 mb-10 italic text-lg leading-relaxed flex-1">"{testimonial.story}"</p>
                      <div className="flex items-center gap-5 mt-auto">
                        <div className="w-14 h-14 bg-gradient-to-br from-primary to-blue-500 rounded-full flex items-center justify-center font-bold text-xl text-white shadow-lg">
                          {testimonial.studentName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-white font-poppins text-lg">{testimonial.studentName}</h4>
                          <p className="text-sm text-gray-400">{testimonial.university}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center mt-16">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white hover:text-gray-900 rounded-full px-8" asChild>
                <Link href="/success-stories">View All Stories</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-32 premium-gradient-bg text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold font-poppins mb-8"
          >
            Ready to Start Your Journey?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto font-light"
          >
            Get personalized guidance from our experts and take the first step towards your international education.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 text-xl px-12 py-8 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:scale-105 group" asChild>
              <Link href="/consultation" className="flex items-center gap-3">
                Book Your Free Consultation
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

