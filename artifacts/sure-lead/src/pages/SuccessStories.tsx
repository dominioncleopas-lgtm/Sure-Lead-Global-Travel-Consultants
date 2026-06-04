import { useListTestimonials, getListTestimonialsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function SuccessStories() {
  const { data: testimonials, isLoading } = useListTestimonials({}, {
    query: { queryKey: getListTestimonialsQueryKey({}) }
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-[#0A3D91] pt-24 pb-32 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-poppins mb-6"
          >
            Student <span className="gradient-text-gold">Success Stories</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto font-light"
          >
            Read about the inspiring journeys of students who achieved their international education dreams with Sure Lead Global.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-20 pb-24">
        {isLoading ? (
          <div className="text-center py-20 text-muted-foreground text-lg">Loading success stories...</div>
        ) : testimonials?.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm text-lg">No stories available at the moment.</div>
        ) : (
          <motion.div variants={container} initial="hidden" animate="show" className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {testimonials?.map((testimonial) => (
              <motion.div key={testimonial.id} variants={item} className="bg-white rounded-[24px] p-8 md:p-10 border border-gray-100 shadow-xl relative break-inside-avoid hover-lift overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-bl-[100px] -z-10 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute -top-4 -left-4 text-gray-100 transform -scale-x-100 -z-10 group-hover:text-blue-50 transition-colors duration-500">
                  <Quote size={120} fill="currentColor" />
                </div>
                
                <div className="flex items-center gap-1 text-secondary mb-8">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={i < testimonial.rating ? "currentColor" : "none"} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={i < testimonial.rating ? 0 : 1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-10 relative z-10 leading-relaxed text-lg font-light">"{testimonial.story}"</p>
                <div className="flex items-center gap-5 mt-auto pt-6 border-t border-gray-100">
                  {testimonial.photoUrl ? (
                    <img src={testimonial.photoUrl} alt={testimonial.studentName} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md" />
                  ) : (
                    <div className="w-14 h-14 rounded-full premium-gradient-bg flex items-center justify-center text-white font-bold text-xl border-2 border-white shadow-md">
                      {testimonial.studentName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-gray-900 font-poppins text-lg">{testimonial.studentName}</h4>
                    <p className="text-sm text-gray-500 font-medium">{testimonial.university}, {testimonial.country}</p>
                    {testimonial.program && <p className="text-xs text-primary font-semibold mt-1 bg-primary/5 inline-block px-2 py-0.5 rounded">{testimonial.program}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
