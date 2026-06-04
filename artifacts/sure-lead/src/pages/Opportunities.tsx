import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  useListScholarships, getListScholarshipsQueryKey,
  useListUniversities, getListUniversitiesQueryKey,
  useListInternships, getListInternshipsQueryKey
} from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-primary mb-4 font-poppins text-center">Opportunities Portal</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Explore global opportunities including scholarships, top universities, and international internships to advance your career.
        </p>

        <Tabs defaultValue="scholarships" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto mb-12">
            <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
            <TabsTrigger value="universities">Universities</TabsTrigger>
            <TabsTrigger value="internships">Internships</TabsTrigger>
          </TabsList>

          <TabsContent value="scholarships">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border mb-8 grid md:grid-cols-4 gap-4">
              <Input 
                placeholder="Search scholarships..." 
                value={scholarshipFilters.search}
                onChange={(e) => setScholarshipFilters(p => ({ ...p, search: e.target.value }))}
              />
              <Select onValueChange={(v) => setScholarshipFilters(p => ({ ...p, country: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setScholarshipFilters(p => ({ ...p, degreeLevel: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Degree Level" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Undergraduate">Undergraduate</SelectItem>
                  <SelectItem value="Postgraduate">Postgraduate</SelectItem>
                  <SelectItem value="PhD">PhD</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setScholarshipFilters(p => ({ ...p, fundingType: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Funding Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Fully Funded">Fully Funded</SelectItem>
                  <SelectItem value="Partial">Partial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loadingScholarships ? (
              <div className="text-center py-12 text-muted-foreground">Loading scholarships...</div>
            ) : scholarships?.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground bg-white rounded-xl border border-border">No scholarships found matching your criteria.</div>
            ) : (
              <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {scholarships?.map((scholarship) => (
                  <motion.div key={scholarship.id} variants={item} className="bg-white rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                    <div className="p-6 flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <span className="bg-secondary/20 text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full">{scholarship.fundingType}</span>
                        <span className="text-xs text-muted-foreground font-medium">{scholarship.country}</span>
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-2 font-poppins">{scholarship.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{scholarship.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                        <div className="flex items-center gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" /></svg>
                          {scholarship.degreeLevel}
                        </div>
                        <div className="flex items-center gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {new Date(scholarship.deadline).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="p-6 border-t border-border bg-gray-50/50 mt-auto">
                      <Button className="w-full" variant="outline" asChild>
                        <Link href="/consultation">Apply Now</Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </TabsContent>

          <TabsContent value="universities">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border mb-8 grid md:grid-cols-3 gap-4">
              <Input 
                placeholder="Search universities..." 
                value={universityFilters.search}
                onChange={(e) => setUniversityFilters(p => ({ ...p, search: e.target.value }))}
              />
              <Select onValueChange={(v) => setUniversityFilters(p => ({ ...p, country: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setUniversityFilters(p => ({ ...p, degreeType: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Degree Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Bachelors">Bachelors</SelectItem>
                  <SelectItem value="Masters">Masters</SelectItem>
                  <SelectItem value="PhD">PhD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loadingUniversities ? (
              <div className="text-center py-12 text-muted-foreground">Loading universities...</div>
            ) : universities?.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground bg-white rounded-xl border border-border">No universities found matching your criteria.</div>
            ) : (
              <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {universities?.map((university) => (
                  <motion.div key={university.id} variants={item} className="bg-white rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                    {university.imageUrl && (
                      <div className="h-48 overflow-hidden bg-muted">
                        <img src={university.imageUrl} alt={university.name} className="w-full h-full object-cover transition-transform hover:scale-105" />
                      </div>
                    )}
                    <div className="p-6 flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-primary font-poppins">{university.name}</h3>
                      </div>
                      <p className="text-sm font-medium text-secondary-foreground mb-4">{university.country}</p>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{university.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
                        {university.ranking && (
                          <span className="bg-gray-100 px-2 py-1 rounded">Rank: #{university.ranking}</span>
                        )}
                        <span className="bg-gray-100 px-2 py-1 rounded">{university.degreeType}</span>
                        {university.tuitionRange && (
                          <span className="bg-gray-100 px-2 py-1 rounded">{university.tuitionRange}</span>
                        )}
                      </div>
                    </div>
                    <div className="p-6 border-t border-border bg-gray-50/50 mt-auto">
                      <Button className="w-full" asChild>
                        <Link href="/consultation">Enquire Now</Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </TabsContent>

          <TabsContent value="internships">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border mb-8 grid md:grid-cols-4 gap-4">
              <Input 
                placeholder="Search internships..." 
                value={internshipFilters.search}
                onChange={(e) => setInternshipFilters(p => ({ ...p, search: e.target.value }))}
              />
              <Select onValueChange={(v) => setInternshipFilters(p => ({ ...p, country: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setInternshipFilters(p => ({ ...p, field: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Field" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fields</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setInternshipFilters(p => ({ ...p, duration: v === "all" ? "" : v }))}>
                <SelectTrigger><SelectValue placeholder="Duration" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  <SelectItem value="3 months">3 months</SelectItem>
                  <SelectItem value="6 months">6 months</SelectItem>
                  <SelectItem value="12 months">12 months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loadingInternships ? (
              <div className="text-center py-12 text-muted-foreground">Loading internships...</div>
            ) : internships?.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground bg-white rounded-xl border border-border">No internships found matching your criteria.</div>
            ) : (
              <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {internships?.map((internship) => (
                  <motion.div key={internship.id} variants={item} className="bg-white rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                    <div className="p-6 flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-primary/80 uppercase tracking-wider">{internship.field}</span>
                        <span className="text-xs text-muted-foreground font-medium">{internship.country}</span>
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-1 font-poppins">{internship.title}</h3>
                      <p className="text-sm font-medium text-gray-700 mb-4">{internship.company}</p>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{internship.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 mb-4">
                        <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {internship.duration}
                        </div>
                        {internship.stipend && (
                          <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded font-medium">
                            {internship.stipend}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-6 border-t border-border bg-gray-50/50 mt-auto">
                      <Button className="w-full" variant="outline" asChild>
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
