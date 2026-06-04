import { useGetAdminDashboardStats, getGetAdminDashboardStatsQueryKey } from "@workspace/api-client-react";
import { Users, Calendar, GraduationCap, Briefcase, BookOpen, MessageSquare } from "lucide-react";

export function AdminDashboard() {
  const { data: stats, isLoading } = useGetAdminDashboardStats({
    query: { queryKey: getGetAdminDashboardStatsQueryKey() }
  });

  if (isLoading) {
    return <div className="text-muted-foreground">Loading dashboard...</div>;
  }

  if (!stats) return null;

  const statCards = [
    { label: "Total Leads", value: stats.totalLeads, icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Consultations", value: stats.totalBookings, icon: Calendar, color: "text-indigo-600", bg: "bg-indigo-100" },
    { label: "Universities", value: stats.totalUniversities, icon: GraduationCap, color: "text-emerald-600", bg: "bg-emerald-100" },
    { label: "Scholarships", value: stats.totalScholarships, icon: BookOpen, color: "text-amber-600", bg: "bg-amber-100" },
    { label: "Internships", value: stats.totalInternships, icon: Briefcase, color: "text-purple-600", bg: "bg-purple-100" },
    { label: "Testimonials", value: stats.totalTestimonials, icon: MessageSquare, color: "text-rose-600", bg: "bg-rose-100" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-poppins text-gray-900">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome to the Sure Lead Global admin portal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-xl border border-border shadow-sm flex flex-col items-center justify-center text-center">
              <div className={`w-12 h-12 rounded-full ${card.bg} ${card.color} flex items-center justify-center mb-4`}>
                <Icon size={24} />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{card.value}</p>
              <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-border bg-gray-50 flex justify-between items-center">
            <h2 className="font-bold text-gray-900 font-poppins">Recent Consultations</h2>
          </div>
          <div className="divide-y divide-border">
            {stats.recentBookings.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">No recent bookings</div>
            ) : (
              stats.recentBookings.map(booking => (
                <div key={booking.id} className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-900">{booking.fullName}</p>
                    <p className="text-sm text-muted-foreground mt-1">{booking.intendedCourse} in {booking.countryOfInterest}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${
                      booking.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {booking.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-2">{new Date(booking.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-border bg-gray-50 flex justify-between items-center">
            <h2 className="font-bold text-gray-900 font-poppins">Recent Leads</h2>
          </div>
          <div className="divide-y divide-border">
            {stats.recentLeads.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">No recent leads</div>
            ) : (
              stats.recentLeads.map(lead => (
                <div key={lead.id} className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-900">{lead.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{lead.email}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                      {lead.source || 'Website'}
                    </span>
                    <p className="text-xs text-muted-foreground mt-2">{new Date(lead.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
