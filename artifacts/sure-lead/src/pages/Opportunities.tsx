import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  useListScholarships, getListScholarshipsQueryKey,
  useListUniversities, getListUniversitiesQueryKey,
  useListInternships, getListInternshipsQueryKey
} from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Search, MapPin, GraduationCap, DollarSign, Clock, Building2, Briefcase } from "lucide-react";

export function Opportunities() {
  const [scholarshipFilters, setScholarshipFilters] = useState({ search: "", country: "", degreeLevel: "", fundingType: "" });
  const [universityFilters, setUniversityFilters] = useState({ search: "", country: "", degreeType: "" });
  const [internshipFilters, setInternshipFilters] = useState({ search: "", country: "", field: "", duration: "" });

  const { data: scholarships, isLoading: loadingScholarships } = useListScholarships(scholarshipFilters, {
    query: { queryKey: getListScholarshipsQueryKey(scholarshipFilters) }
  });

  const { data: universities, isLoading: loadingUniversities } = useListUniversities(universityFilters, {
    query: { queryKey: getListUniversitiesQueryKey(universityFilters) }
  });

  const { data: internships, isLoading: loadingInternships } = useListInternships(internshipFilters, {
    query: { queryKey: getListInternshipsQueryKey(internshipFilters) }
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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-poppins mb-6"
          >
            Opportunities <span className="gradient-text-gold">Portal</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto font-light"
          >
            Explore global scholarships, world-class universities, and career-accelerating internships.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-20 pb-24">
        <Tabs defaultValue="scholarships" className="w-full">
          <div className="bg-white rounded-full p-2 shadow-lg mb-12 max-w-3xl mx-auto border border-gray-100">
            <TabsList className="grid w-full grid-cols-3 bg-transparent p-0">
              <TabsTrigger value="scholarships" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md py-3 text-base">Scholarships</TabsTrigger>
              <TabsTrigger value="universities" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md py-3 text-base">Universities</TabsTrigger>
              <TabsTrigger value="internships" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md py-3 text-base">Internships</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="scholarships">
            {/* Sticky Filter Bar */}
            <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-gray-100 mb-10 grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input 
                  placeholder="Search scholarships..." 
                  value={scholarshipFilters.search}
                  onChange={(e) => setScholarshipFilters(p => ({ ...p, search: e.target.value }))}
                  className="pl-10 bg-white border-gray-200"
                />
              </div>
              <Select onValueChange={(v) => setScholarshipFilters(p => ({ ...p, country: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setScholarshipFilters(p => ({ ...p, degreeLevel: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Degree Level" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Undergraduate">Undergraduate</SelectItem>
                  <SelectItem value="Postgraduate">Postgraduate</SelectItem>
                  <SelectItem value="PhD">PhD</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setScholarshipFilters(p => ({ ...p, fundingType: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Funding Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Fully Funded">Fully Funded</SelectItem>
                  <SelectItem value="Partial">Partial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loadingScholarships ? (
              <div className="text-center py-20 text-muted-foreground text-lg">Searching opportunities...</div>
            ) : scholarships?.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground bg-white rounded-2xl border border-gray-100 shadow-sm text-lg">No scholarships found matching your criteria.</div>
            ) : (
              <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {scholarships?.map((scholarship) => (
                  <motion.div key={scholarship.id} variants={item} className="bg-white rounded-[24px] border border-gray-100 overflow-hidden shadow-sm hover-lift flex flex-col group">
                    <div className="p-8 flex-1">
                      <div className="flex justify-between items-start mb-6">
                        <Badge className={`${scholarship.fundingType === 'Fully Funded' ? 'bg-green-100 text-green-800 hover:bg-green-100' : 'bg-blue-100 text-blue-800 hover:bg-blue-100'} border-0 px-3 py-1 text-xs uppercase tracking-wider`}>
                          {scholarship.fundingType}
                        </Badge>
                        <div className="flex items-center text-gray-500 text-sm font-medium bg-gray-50 px-3 py-1 rounded-full">
                          <MapPin size={14} className="mr-1" /> {scholarship.country}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins group-hover:text-primary transition-colors">{scholarship.title}</h3>
                      <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">{scholarship.description}</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-gray-700 text-sm">
                          <GraduationCap size={16} className="text-primary mr-3 shrink-0" />
                          <span className="font-medium">{scholarship.degreeLevel}</span>
                        </div>
                        <div className="flex items-center text-gray-700 text-sm">
                          <Clock size={16} className="text-red-500 mr-3 shrink-0" />
                          <span>Deadline: <span className="font-semibold text-red-600">{new Date(scholarship.deadline).toLocaleDateString()}</span></span>
                        </div>
                        {scholarship.amount && (
                          <div className="flex items-center text-gray-700 text-sm">
                            <DollarSign size={16} className="text-green-600 mr-3 shrink-0" />
                            <span className="font-medium text-green-700">{scholarship.amount}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-6 pt-0 mt-auto">
                      <Button className="w-full rounded-xl h-12 bg-gray-900 hover:bg-primary text-white transition-colors" asChild>
                        <Link href="/consultation">Apply with Sure Lead</Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </TabsContent>

          {/* Similar structure for Universities and Internships */}
          <TabsContent value="universities">
            <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-gray-100 mb-10 grid md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input 
                  placeholder="Search universities..." 
                  value={universityFilters.search}
                  onChange={(e) => setUniversityFilters(p => ({ ...p, search: e.target.value }))}
                  className="pl-10 bg-white border-gray-200"
                />
              </div>
              <Select onValueChange={(v) => setUniversityFilters(p => ({ ...p, country: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setUniversityFilters(p => ({ ...p, degreeType: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Degree Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Bachelors">Bachelors</SelectItem>
                  <SelectItem value="Masters">Masters</SelectItem>
                  <SelectItem value="PhD">PhD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loadingUniversities ? (
              <div className="text-center py-20 text-muted-foreground text-lg">Searching universities...</div>
            ) : universities?.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground bg-white rounded-2xl border border-gray-100 shadow-sm text-lg">No universities found.</div>
            ) : (
              <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {universities?.map((university) => (
                  <motion.div key={university.id} variants={item} className="bg-white rounded-[24px] border border-gray-100 overflow-hidden shadow-sm hover-lift flex flex-col">
                    {university.imageUrl ? (
                      <div className="h-56 overflow-hidden">
                        <img src={university.imageUrl} alt={university.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                      </div>
                    ) : (
                      <div className="h-56 bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
                        <Building2 size={48} className="text-blue-200" />
                      </div>
                    )}
                    <div className="p-8 flex-1">
                      <div className="flex items-center text-secondary font-semibold text-sm mb-3">
                        <MapPin size={14} className="mr-1" /> {university.country}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 font-poppins">{university.name}</h3>
                      <p className="text-gray-600 mb-6 line-clamp-3">{university.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-6">
                        {university.ranking && (
                          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Rank #{university.ranking}</Badge>
                        )}
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">{university.degreeType}</Badge>
                      </div>
                    </div>
                    <div className="p-6 pt-0 mt-auto">
                      <Button className="w-full rounded-xl h-12" variant="outline" asChild>
                        <Link href="/consultation">Enquire Now</Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </TabsContent>

          <TabsContent value="internships">
            <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-gray-100 mb-10 grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input 
                  placeholder="Search internships..." 
                  value={internshipFilters.search}
                  onChange={(e) => setInternshipFilters(p => ({ ...p, search: e.target.value }))}
                  className="pl-10 bg-white border-gray-200"
                />
              </div>
              <Select onValueChange={(v) => setInternshipFilters(p => ({ ...p, country: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setInternshipFilters(p => ({ ...p, field: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Field" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fields</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setInternshipFilters(p => ({ ...p, duration: v === "all" ? "" : v }))}>
                <SelectTrigger className="bg-white"><SelectValue placeholder="Duration" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  <SelectItem value="3 months">3 months</SelectItem>
                  <SelectItem value="6 months">6 months</SelectItem>
                  <SelectItem value="12 months">12 months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loadingInternships ? (
              <div className="text-center py-20 text-muted-foreground text-lg">Searching internships...</div>
            ) : internships?.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground bg-white rounded-2xl border border-gray-100 shadow-sm text-lg">No internships found.</div>
            ) : (
              <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {internships?.map((internship) => (
                  <motion.div key={internship.id} variants={item} className="bg-white rounded-[24px] border border-gray-100 overflow-hidden shadow-sm hover-lift flex flex-col">
                    <div className="p-8 flex-1">
                      <div className="flex justify-between items-start mb-6">
                        <Badge className="bg-indigo-100 text-indigo-800 hover:bg-indigo-100 border-0 px-3 py-1 uppercase tracking-wider">{internship.field}</Badge>
                        <div className="flex items-center text-gray-500 text-sm font-medium bg-gray-50 px-3 py-1 rounded-full">
                          <MapPin size={14} className="mr-1" /> {internship.country}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 font-poppins">{internship.title}</h3>
                      <p className="text-lg text-primary font-medium mb-6 flex items-center">
                        <Building2 size={18} className="mr-2 opacity-70" /> {internship.company}
                      </p>
                      <p className="text-gray-600 mb-6 line-clamp-3">{internship.description}</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-gray-700 text-sm">
                          <Clock size={16} className="text-gray-400 mr-3 shrink-0" />
                          <span className="font-medium">{internship.duration}</span>
                        </div>
                        {internship.stipend && (
                          <div className="flex items-center text-gray-700 text-sm">
                            <DollarSign size={16} className="text-green-600 mr-3 shrink-0" />
                            <span className="font-medium text-green-700">{internship.stipend}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-6 pt-0 mt-auto">
                      <Button className="w-full rounded-xl h-12 bg-gray-900 hover:bg-primary text-white" asChild>
                        <Link href="/consultation">Apply Now</Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
