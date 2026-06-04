import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GraduationCap, Globe2, Award, Users, Target, Heart, ArrowRight, CheckCircle2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const values = [
  { icon: Target, title: "Clarity", desc: "We cut through the complexity of international admissions with clear, honest guidance at every step." },
  { icon: Heart, title: "Care", desc: "Every student is treated as a priority. Our team invests personally in each client's success." },
  { icon: Award, title: "Excellence", desc: "We hold ourselves to the highest professional standards in every service we deliver." },
  { icon: Globe2, title: "Access", desc: "We believe every ambitious student deserves access to world-class education, regardless of background." },
];

const milestones = [
  { year: "2018", event: "Founded in Lagos with a mission to democratize international education access" },
  { year: "2019", event: "Expanded to 10 African countries, helping 200+ students secure admissions" },
  { year: "2021", event: "Launched scholarship matching service — 120 fully-funded awards secured in year one" },
  { year: "2023", event: "Reached 1,000+ students admitted to top universities across 45 countries" },
  { year: "2024", event: "Partnerships with 200+ institutions worldwide and expanded to Europe & Asia" },
];

const team = [
  { name: "Dr. Emeka Okafor", role: "Founder & CEO", bio: "Former Oxford graduate and international education consultant with 15+ years of experience guiding students to top global universities." },
  { name: "Aisha Mensah", role: "Head of Scholarships", bio: "Award-winning researcher who has personally secured over $4M in scholarship funding for students across Africa." },
  { name: "James Adeyemi", role: "Visa & Immigration Lead", bio: "Certified immigration specialist with a near-perfect visa success rate across 30+ destination countries." },
  { name: "Priya Nambiar", role: "University Partnerships", bio: "Former admissions officer at top UK and Canadian universities with deep institutional relationships worldwide." },
];

export function About() {
  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A3D91] text-white pt-32 pb-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1800&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full filter blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p variants={fadeUp} className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">
              Our Story
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-bold font-poppins mb-6 leading-tight">
              Built by People Who Believe in Your Potential
            </motion.h1>
            <motion.p variants={fadeUp} className="text-blue-100 text-xl leading-relaxed max-w-3xl mx-auto">
              SURE LEAD GLOBAL was born out of a simple belief — that where you grow up should not determine how far you can go. We exist to make world-class education accessible to every ambitious student.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <motion.p variants={fadeUp} className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Who We Are</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl font-bold font-poppins text-[#0A3D91] mb-6 leading-tight">
                Trusted Partners in International Education
              </motion.h2>
              <motion.p variants={fadeUp} className="text-gray-600 text-lg mb-6 leading-relaxed">
                SURE LEAD GLOBAL is a premier international education and migration support brand committed to helping individuals unlock global opportunities through study, visit, and travel pathways.
              </motion.p>
              <motion.p variants={fadeUp} className="text-gray-600 text-lg mb-8 leading-relaxed">
                We specialize in guiding students, professionals, and aspiring migrants through verified processes that make relocation, admissions, and international opportunities easier, faster, and more accessible.
              </motion.p>
              <motion.div variants={stagger} className="space-y-3 mb-8">
                {["Expert advisors with first-hand international experience", "End-to-end support from application to arrival", "Verified partner network across 45+ countries", "100% transparent, no hidden fees or false promises"].map((item) => (
                  <motion.div key={item} variants={fadeUp} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-[#22C55E] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div variants={fadeUp}>
                <Button size="lg" asChild className="bg-[#0A3D91] hover:bg-[#0A3D91]/90 text-white rounded-full gap-2">
                  <Link href="/consultation">Book a Free Consultation <ArrowRight size={18} /></Link>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" as const }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80"
                  alt="Students studying abroad"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D91]/40 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-[200px]">
                <p className="text-4xl font-bold font-poppins text-[#0A3D91]">1,250+</p>
                <p className="text-gray-600 text-sm mt-1">Students Admitted Worldwide</p>
              </div>
              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-[#D4A017] to-[#FBBF24] rounded-2xl shadow-xl p-6 max-w-[200px]">
                <p className="text-4xl font-bold font-poppins text-white">45+</p>
                <p className="text-white/90 text-sm mt-1">Countries Served</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-gradient-to-r from-[#0A3D91] to-[#3B82F6] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Our Mission</p>
            <p className="text-3xl md:text-4xl font-bold font-poppins leading-relaxed">
              "To connect people to life-changing global opportunities with clarity, honesty, and expert support."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">What Drives Us</p>
            <h2 className="text-4xl font-bold font-poppins text-[#0A3D91]">Our Core Values</h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} variants={fadeUp} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover-lift group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] flex items-center justify-center mb-6 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={26} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold font-poppins text-[#0A3D91] mb-3">{v.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Our Journey</p>
            <h2 className="text-4xl font-bold font-poppins text-[#0A3D91]">Milestones That Matter</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0A3D91] to-[#3B82F6]" />
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-8">
              {milestones.map((m) => (
                <motion.div key={m.year} variants={fadeUp} className="flex gap-8 pl-20 relative">
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] flex items-center justify-center shadow-lg shadow-blue-200 flex-shrink-0">
                    <span className="text-white font-bold text-xs leading-tight text-center">{m.year}</span>
                  </div>
                  <div className="bg-[#F8FAFC] rounded-2xl p-6 flex-1 border border-gray-100">
                    <p className="text-gray-700 leading-relaxed">{m.event}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">The People Behind Your Success</p>
            <h2 className="text-4xl font-bold font-poppins text-[#0A3D91]">Our Leadership Team</h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <motion.div key={member.name} variants={fadeUp} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover-lift group">
                <div className="h-48 bg-gradient-to-br from-[#0A3D91] to-[#3B82F6] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center">
                      <Users size={36} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white/10 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold font-poppins text-[#0A3D91] text-lg mb-1">{member.name}</h3>
                  <p className="text-secondary font-semibold text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <GraduationCap size={48} className="text-secondary mx-auto mb-6" />
            <h2 className="text-4xl font-bold font-poppins mb-4">Ready to Write Your Story?</h2>
            <p className="text-gray-300 text-xl mb-10">Join over 1,250 students who trusted SURE LEAD GLOBAL to open the door to their future.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="bg-gradient-to-r from-[#D4A017] to-[#FBBF24] text-white hover:opacity-90 rounded-full px-8 gap-2 font-semibold">
                <Link href="/consultation">Book a Free Consultation <ArrowRight size={18} /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/30 text-white hover:bg-white/10 rounded-full px-8">
                <Link href="/opportunities">Explore Opportunities</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
