import { useListTestimonials, getListTestimonialsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-6 font-poppins">Success Stories</h1>
          <p className="text-lg text-muted-foreground">
            Read about the inspiring journeys of students who achieved their international education dreams with Sure Lead Global.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading success stories...</div>
        ) : testimonials?.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground bg-gray-50 rounded-xl border border-border">No stories available at the moment.</div>
        ) : (
          <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial) => (
              <motion.div key={testimonial.id} variants={item} className="bg-gray-50 rounded-xl p-8 border border-border relative">
                <div className="absolute top-8 right-8 text-secondary opacity-20">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.87a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.353.81 2.133 1a5.99 5.99 0 011.925-3.545 3.75 3.75 0 013.255 3.717z" clipRule="evenodd" /></svg>
                </div>
                <div className="flex items-center gap-1 text-secondary mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={i < testimonial.rating ? "currentColor" : "none"} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={i < testimonial.rating ? 0 : 1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-8 relative z-10 leading-relaxed text-lg">"{testimonial.story}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  {testimonial.photoUrl ? (
                    <img src={testimonial.photoUrl} alt={testimonial.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border-2 border-white shadow-sm">
                      {testimonial.studentName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-primary font-poppins">{testimonial.studentName}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.university}, {testimonial.country}</p>
                    {testimonial.program && <p className="text-xs text-secondary-foreground font-medium mt-0.5">{testimonial.program}</p>}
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
