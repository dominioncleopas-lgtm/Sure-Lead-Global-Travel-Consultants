import { useState } from "react";
import { useListConsultations, getListConsultationsQueryKey, useUpdateConsultation } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

export function AdminConsultations() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const statusParam = statusFilter === "all" ? undefined : statusFilter;
  const { data: consultations, isLoading } = useListConsultations(
    statusParam ? { status: statusParam } : {}, 
    { query: { queryKey: getListConsultationsQueryKey(statusParam ? { status: statusParam } : {}) } }
  );

  const updateConsultation = useUpdateConsultation();

  const handleStatusChange = (id: number, status: string) => {
    updateConsultation.mutate({ id, data: { status } }, {
      onSuccess: () => {
        toast({ title: "Status updated successfully" });
        queryClient.invalidateQueries({ queryKey: getListConsultationsQueryKey() });
      },
      onError: () => {
        toast({ title: "Failed to update status", variant: "destructive" });
      }
    });
  };

  // Client-side filtering and pagination
  const filtered = consultations?.filter(c => 
    c.fullName.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  ) || [];

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Consultations</h1>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <Input 
              placeholder="Search name or email..." 
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50 border-b">
            <TableRow>
              <TableHead className="font-semibold text-gray-900">Date/Time</TableHead>
              <TableHead className="font-semibold text-gray-900">Client</TableHead>
              <TableHead className="font-semibold text-gray-900">Interest</TableHead>
              <TableHead className="font-semibold text-gray-900">Contact</TableHead>
              <TableHead className="font-semibold text-gray-900">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">Loading...</TableCell>
              </TableRow>
            ) : paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">No consultations found.</TableCell>
              </TableRow>
            ) : (
              paginated.map((consultation) => (
                <TableRow key={consultation.id} className="hover:bg-gray-50 transition-colors">
                  <TableCell>
                    <div className="font-medium text-gray-900">{new Date(consultation.preferredDate).toLocaleDateString()}</div>
                    <div className="text-xs text-gray-500">{new Date(consultation.preferredDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-gray-900">{consultation.fullName}</div>
                    <div className="text-xs text-gray-500">From: {consultation.countryOfInterest}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-gray-800">{consultation.intendedCourse}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-600">{consultation.email}</div>
                    <div className="text-sm text-gray-500">{consultation.phone}</div>
                  </TableCell>
                  <TableCell>
                    <Select defaultValue={consultation.status} onValueChange={(val) => handleStatusChange(consultation.id, val)}>
                      <SelectTrigger className={`h-9 w-36 border-0 ${
                        consultation.status === 'pending' ? 'bg-amber-50 text-amber-700 focus:ring-amber-500' : 
                        consultation.status === 'confirmed' ? 'bg-blue-50 text-blue-700 focus:ring-blue-500' :
                        consultation.status === 'completed' ? 'bg-green-50 text-green-700 focus:ring-green-500' :
                        'bg-gray-100 text-gray-700 focus:ring-gray-500'
                      } font-semibold text-xs uppercase tracking-wider`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending" className="font-medium">Pending</SelectItem>
                        <SelectItem value="confirmed" className="font-medium">Confirmed</SelectItem>
                        <SelectItem value="completed" className="font-medium">Completed</SelectItem>
                        <SelectItem value="cancelled" className="font-medium">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50">
            <p className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-900">{(page - 1) * itemsPerPage + 1}</span> to <span className="font-medium text-gray-900">{Math.min(page * itemsPerPage, filtered.length)}</span> of <span className="font-medium text-gray-900">{filtered.length}</span> results
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="h-8 w-8 p-0">
                <ChevronLeft size={16} />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="h-8 w-8 p-0">
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
