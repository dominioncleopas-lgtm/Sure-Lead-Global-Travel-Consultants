import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { PublicLayout } from "@/components/layout/PublicLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";

import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Services } from "@/pages/Services";
import { Opportunities } from "@/pages/Opportunities";
import { SuccessStories } from "@/pages/SuccessStories";
import { Blog } from "@/pages/Blog";
import { BlogPostDetail } from "@/pages/BlogPostDetail";
import { Consultation } from "@/pages/Consultation";
import { Contact } from "@/pages/Contact";

import { AdminLogin } from "@/pages/admin/Login";
import { AdminDashboard } from "@/pages/admin/Dashboard";
import { AdminConsultations } from "@/pages/admin/Consultations";
import { AdminLeads } from "@/pages/admin/Leads";
import { AdminScholarships } from "@/pages/admin/Scholarships";
import { AdminUniversities } from "@/pages/admin/Universities";
import { AdminInternships } from "@/pages/admin/Internships";
import { AdminBlog } from "@/pages/admin/Blog";
import { AdminTestimonials } from "@/pages/admin/Testimonials";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/admin/login" component={AdminLogin} />
      
      {/* Admin Routes */}
      <Route path="/admin" nest>
        <AdminLayout>
          <Switch>
            <Route path="/" component={AdminDashboard} />
            <Route path="/consultations" component={AdminConsultations} />
            <Route path="/leads" component={AdminLeads} />
            <Route path="/scholarships" component={AdminScholarships} />
            <Route path="/universities" component={AdminUniversities} />
            <Route path="/internships" component={AdminInternships} />
            <Route path="/blog" component={AdminBlog} />
            <Route path="/testimonials" component={AdminTestimonials} />
          </Switch>
        </AdminLayout>
      </Route>

      {/* Public Routes */}
      <Route path="/">
        <PublicLayout><Home /></PublicLayout>
      </Route>
      <Route path="/about">
        <PublicLayout><About /></PublicLayout>
      </Route>
      <Route path="/services">
        <PublicLayout><Services /></PublicLayout>
      </Route>
      <Route path="/opportunities">
        <PublicLayout><Opportunities /></PublicLayout>
      </Route>
      <Route path="/success-stories">
        <PublicLayout><SuccessStories /></PublicLayout>
      </Route>
      <Route path="/blog">
        <PublicLayout><Blog /></PublicLayout>
      </Route>
      <Route path="/blog/:id">
        <PublicLayout><BlogPostDetail /></PublicLayout>
      </Route>
      <Route path="/consultation">
        <PublicLayout><Consultation /></PublicLayout>
      </Route>
      <Route path="/contact">
        <PublicLayout><Contact /></PublicLayout>
      </Route>
      
      {/* Fallback */}
      <Route>
        <PublicLayout><NotFound /></PublicLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
