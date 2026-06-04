import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useGetSiteStats, getGetSiteStatsQueryKey, useListTestimonials, getListTestimonialsQueryKey } from "@workspace/api-client-react";

function AnimatedCounter({ value, label }: { value: number; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <div ref={ref} className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
      <motion.h3 
        className="text-4xl md:text-5xl font-bold font-poppins mb-2 text-white"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        {value}+
      </motion.h3>
      <p className="text-blue-100 font-medium">{label}</p>
    </div>
  );
}

export function Home() {
  const { data: stats } = useGetSiteStats({
    query: { queryKey: getGetSiteStatsQueryKey() }
  });
  
  const { data: testimonials } = useListTestimonials({ featured: true }, {
    query: { queryKey: getListTestimonialsQueryKey({ featured: true }) }
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-white py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold font-poppins mb-6 leading-tight"
          >
            Study Abroad With <span className="text-secondary">Confidence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Your trusted partner in international education, scholarships, and career advancement. We help you navigate the journey to world-class universities.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6" asChild>
              <Link href="/consultation">Book a Free Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white text-lg px-8 py-6" asChild>
              <Link href="/opportunities">Explore Opportunities</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <AnimatedCounter value={stats?.studentsAdmitted || 5000} label="Students Admitted" />
            <AnimatedCounter value={stats?.scholarshipsSecured || 1500} label="Scholarships Secured" />
            <AnimatedCounter value={stats?.countriesServed || 25} label="Countries Served" />
            <AnimatedCounter value={stats?.partnerInstitutions || 300} label="Partner Institutions" />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-primary">Comprehensive Guidance</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">From course selection to pre-departure briefing, we provide end-to-end support for your international education journey.</p>
            <div className="h-1 w-20 bg-secondary mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Study Admissions", desc: "Expert guidance for undergraduate, postgraduate, and professional program applications to top global universities." },
              { title: "Scholarship Support", desc: "Identify and apply for fully funded, partial, and government scholarships globally to fund your dreams." },
              { title: "Visa Processing", desc: "Comprehensive support for documentation, interview preparation, and compliance to ensure visa success." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-2xl shadow-sm border border-border hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4 font-poppins">{service.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">{service.desc}</p>
                <Link href="/services" className="text-secondary font-semibold hover:text-primary transition-colors inline-flex items-center gap-2">
                  Learn More 
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-primary">Student Success Stories</h2>
              <div className="h-1 w-20 bg-secondary mx-auto mt-6 rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial, i) => (
                <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-border">
                  <div className="flex items-center gap-1 text-secondary mb-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-8 italic">"{testimonial.story}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                      {testimonial.studentName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary font-poppins">{testimonial.studentName}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.university}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link href="/success-stories">View All Stories</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gray-800 mb-10 max-w-2xl mx-auto">Get personalized guidance from our experts and take the first step towards your international education.</p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6" asChild>
            <Link href="/consultation">Book Your Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
