export function Services() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-primary mb-12 font-poppins text-center">Our Services</h1>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 border border-border rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-primary mb-4 font-poppins">Study Abroad Admissions</h2>
            <p className="text-muted-foreground mb-4">Undergraduate, postgraduate, and professional admissions assistance for top universities worldwide.</p>
          </div>
          <div className="bg-white p-8 border border-border rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-primary mb-4 font-poppins">Scholarships</h2>
            <p className="text-muted-foreground mb-4">We help identify fully funded, partial, government, and university-specific funding opportunities.</p>
          </div>
          <div className="bg-white p-8 border border-border rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-primary mb-4 font-poppins">Student Visa Guidance</h2>
            <p className="text-muted-foreground mb-4">Complete documentation, preparation, and interview coaching to ensure visa success.</p>
          </div>
          <div className="bg-white p-8 border border-border rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-primary mb-4 font-poppins">International Internships</h2>
            <p className="text-muted-foreground mb-4">Summer, graduate, and research internships to build your global career profile.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
