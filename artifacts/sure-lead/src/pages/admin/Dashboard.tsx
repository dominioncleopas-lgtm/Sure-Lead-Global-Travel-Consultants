import { useGetAdminDashboardStats, getGetAdminDashboardStatsQueryKey } from "@workspace/api-client-react";
import { Users, Calendar, GraduationCap, Briefcase, BookOpen, MessageSquare } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

export function AdminDashboard() {
  const { data: stats, isLoading } = useGetAdminDashboardStats({
    query: { queryKey: getGetAdminDashboardStatsQueryKey() }
  });

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-[50vh] text-muted-foreground">Loading dashboard...</div>;
  }

  if (!stats) return null;

  const statCards = [
    { label: "Total Leads", value: stats.totalLeads, icon: Users, color: "text-blue-600", bg: "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200" },
    { label: "Consultations", value: stats.totalBookings, icon: Calendar, color: "text-indigo-600", bg: "bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200" },
    { label: "Universities", value: stats.totalUniversities, icon: GraduationCap, color: "text-emerald-600", bg: "bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200" },
    { label: "Scholarships", value: stats.totalScholarships, icon: BookOpen, color: "text-amber-600", bg: "bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200" },
    { label: "Internships", value: stats.totalInternships, icon: Briefcase, color: "text-purple-600", bg: "bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200" },
    { label: "Testimonials", value: stats.totalTestimonials, icon: MessageSquare, color: "text-rose-600", bg: "bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200" },
  ];

  // Dummy data for the chart, ideally this would come from the API
  const chartData = [
    { name: 'Mon', leads: 4, bookings: 2 },
    { name: 'Tue', leads: 7, bookings: 3 },
    { name: 'Wed', leads: 5, bookings: 5 },
    { name: 'Thu', leads: 9, bookings: 4 },
    { name: 'Fri', leads: 12, bookings: 8 },
    { name: 'Sat', leads: 3, bookings: 1 },
    { name: 'Sun', leads: 2, bookings: 0 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back. Here is what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className={`p-6 rounded-2xl border shadow-sm flex flex-col transition-transform hover:-translate-y-1 ${card.bg}`}>
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-xl bg-white/50 backdrop-blur-sm ${card.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{card.value}</p>
              <p className="text-sm font-medium text-gray-600">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
        <h2 className="font-bold text-gray-900 font-poppins mb-6">Activity Overview</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <RechartsTooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="leads" name="New Leads" fill="#0A3D91" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="bookings" name="Consultations" fill="#D4A017" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-border flex justify-between items-center">
            <h2 className="font-bold text-gray-900 font-poppins">Recent Consultations</h2>
          </div>
          <div className="divide-y divide-border">
            {stats.recentBookings.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No recent bookings</div>
            ) : (
              stats.recentBookings.map(booking => (
                <div key={booking.id} className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-900">{booking.fullName}</p>
                    <p className="text-sm text-muted-foreground mt-1">{booking.intendedCourse} • {booking.countryOfInterest}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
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

        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-border flex justify-between items-center">
            <h2 className="font-bold text-gray-900 font-poppins">Recent Leads</h2>
          </div>
          <div className="divide-y divide-border">
            {stats.recentLeads.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No recent leads</div>
            ) : (
              stats.recentLeads.map(lead => (
                <div key={lead.id} className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-900">{lead.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{lead.email}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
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
