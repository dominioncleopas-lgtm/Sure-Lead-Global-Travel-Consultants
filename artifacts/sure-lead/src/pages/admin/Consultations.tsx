import { useState } from "react";
import { useListConsultations, getListConsultationsQueryKey, useUpdateConsultation } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export function AdminConsultations() {
  const [statusFilter, setStatusFilter] = useState<string>("");
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const { data: consultations, isLoading } = useListConsultations(
    statusFilter ? { status: statusFilter } : {}, 
    { query: { queryKey: getListConsultationsQueryKey(statusFilter ? { status: statusFilter } : {}) } }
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins text-gray-900">Consultations</h1>
        <div className="w-48">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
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

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Date/Time</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Interest</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">Loading...</TableCell>
              </TableRow>
            ) : consultations?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No consultations found.</TableCell>
              </TableRow>
            ) : (
              consultations?.map((consultation) => (
                <TableRow key={consultation.id}>
                  <TableCell>
                    <div className="font-medium">{new Date(consultation.preferredDate).toLocaleDateString()}</div>
                    <div className="text-xs text-muted-foreground">{new Date(consultation.preferredDate).toLocaleTimeString()}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-gray-900">{consultation.fullName}</div>
                    <div className="text-xs text-muted-foreground">From: {consultation.countryOfInterest}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{consultation.intendedCourse}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{consultation.email}</div>
                    <div className="text-sm">{consultation.phone}</div>
                  </TableCell>
                  <TableCell>
                    <Select defaultValue={consultation.status} onValueChange={(val) => handleStatusChange(consultation.id, val)}>
                      <SelectTrigger className="h-8 w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
