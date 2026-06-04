import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, MessageSquare, BookOpen, GraduationCap, Briefcase, FileText } from "lucide-react";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      setLocation("/admin/login");
    }
  }, [location, setLocation]);

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/consultations", label: "Consultations", icon: MessageSquare },
    { href: "/admin/leads", label: "Leads", icon: Users },
    { href: "/admin/scholarships", label: "Scholarships", icon: BookOpen },
    { href: "/admin/universities", label: "Universities", icon: GraduationCap },
    { href: "/admin/internships", label: "Internships", icon: Briefcase },
    { href: "/admin/blog", label: "Blog", icon: FileText },
    { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquare },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setLocation("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 fixed h-full z-10">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <span className="font-poppins font-bold text-lg">Admin Portal</span>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-slate-300 hover:bg-slate-800 hover:text-white w-full text-left mt-8"
          >
            Logout
          </button>
        </nav>
      </aside>
      
      <main className="flex-1 ml-64 min-w-0">
        <header className="h-16 bg-white border-b border-border flex items-center px-8 justify-between sticky top-0 z-10">
          <h1 className="font-poppins font-semibold text-gray-800">SURE LEAD GLOBAL</h1>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
