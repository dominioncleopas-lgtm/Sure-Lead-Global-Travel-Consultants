import { useState, useMemo } from "react";
import {
  useListScholarships, getListScholarshipsQueryKey,
  useDeleteScholarship, useCreateScholarship, useUpdateScholarship,
  type Scholarship, type ScholarshipInput,
} from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const EMPTY: ScholarshipInput = {
  title: "", country: "", degreeLevel: "", fundingType: "",
  deadline: "", description: "", amount: "", imageUrl: "", applyUrl: "", featured: false,
};

export function AdminScholarships() {
  const { data: scholarships, isLoading } = useListScholarships({}, {
    query: { queryKey: getListScholarshipsQueryKey({}) },
  });
  const deleteScholarship = useDeleteScholarship();
  const createScholarship = useCreateScholarship();
  const updateScholarship = useUpdateScholarship();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Scholarship | null>(null);
  const [form, setForm] = useState<ScholarshipInput>(EMPTY);
  const [saving, setSaving] = useState(false);
  
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<keyof Scholarship>("createdAt");
  const [sortDesc, setSortDesc] = useState(true);
  const itemsPerPage = 10;

  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListScholarshipsQueryKey() });

  const openAdd = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (item: Scholarship) => {
    setEditing(item);
    setForm({
      title: item.title, country: item.country, degreeLevel: item.degreeLevel,
      fundingType: item.fundingType, deadline: item.deadline, description: item.description,
      amount: item.amount ?? "", imageUrl: item.imageUrl ?? "", applyUrl: item.applyUrl ?? "",
      featured: item.featured ?? false,
    });
    setOpen(true);
  };

  const handleSave = () => {
    setSaving(true);
    if (editing) {
      updateScholarship.mutate({ id: editing.id, data: form }, {
        onSuccess: () => { toast({ title: "Scholarship updated" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    } else {
      createScholarship.mutate({ data: form }, {
        onSuccess: () => { toast({ title: "Scholarship created" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this scholarship?")) {
      deleteScholarship.mutate({ id }, {
        onSuccess: () => { toast({ title: "Deleted" }); invalidate(); },
      });
    }
  };

  const set = (k: keyof ScholarshipInput, v: string | boolean) =>
    setForm(f => ({ ...f, [k]: v }));

  const handleSort = (field: keyof Scholarship) => {
    if (sortField === field) {
      setSortDesc(!sortDesc);
    } else {
      setSortField(field);
      setSortDesc(false);
    }
  };

  const processedData = useMemo(() => {
    if (!scholarships) return [];
    
    // Filter
    let result = scholarships.filter(s => 
      s.title.toLowerCase().includes(search.toLowerCase()) || 
      s.country.toLowerCase().includes(search.toLowerCase())
    );
    
    // Sort
    result = [...result].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDesc ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
      }
      return 0;
    });
    
    return result;
  }, [scholarships, search, sortField, sortDesc]);

  const totalPages = Math.ceil(processedData.length / itemsPerPage);
  const paginated = processedData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const SortableHead = ({ field, children }: { field: keyof Scholarship, children: React.ReactNode }) => (
    <TableHead onClick={() => handleSort(field)} className="cursor-pointer hover:bg-gray-100 font-semibold text-gray-900 transition-colors">
      <div className="flex items-center gap-1">
        {children}
        <ArrowUpDown size={14} className={`text-gray-400 ${sortField === field ? 'text-primary opacity-100' : 'opacity-50'}`} />
      </div>
    </TableHead>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Scholarships</h1>
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <Input 
              placeholder="Search title or country..." 
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="pl-9 bg-white"
            />
          </div>
          <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90 shrink-0 shadow-md rounded-full px-6">
            <Plus size={16} /> Add Scholarship
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50 border-b">
            <TableRow>
              <SortableHead field="title">Title</SortableHead>
              <SortableHead field="country">Country</SortableHead>
              <SortableHead field="degreeLevel">Level</SortableHead>
              <SortableHead field="fundingType">Type</SortableHead>
              <SortableHead field="deadline">Deadline</SortableHead>
              <TableHead className="text-right font-semibold text-gray-900">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground">Loading...</TableCell></TableRow>
            ) : paginated.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground">No scholarships found.</TableCell></TableRow>
            ) : paginated.map((item) => (
              <TableRow key={item.id} className="hover:bg-gray-50 transition-colors">
                <TableCell className="font-bold text-gray-900 max-w-[200px] truncate">{item.title}</TableCell>
                <TableCell className="text-gray-600 font-medium">{item.country}</TableCell>
                <TableCell><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-semibold uppercase">{item.degreeLevel}</span></TableCell>
                <TableCell><span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-semibold uppercase">{item.fundingType}</span></TableCell>
                <TableCell className="text-red-600 font-medium">{new Date(item.deadline).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 hover:bg-blue-50" onClick={() => openEdit(item)}><Edit size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:bg-red-50" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50">
            <p className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-900">{(page - 1) * itemsPerPage + 1}</span> to <span className="font-medium text-gray-900">{Math.min(page * itemsPerPage, processedData.length)}</span> of <span className="font-medium text-gray-900">{processedData.length}</span> results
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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-poppins">{editing ? "Edit Scholarship" : "Add Scholarship"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1">
              <Label>Title *</Label>
              <Input value={form.title} onChange={e => set("title", e.target.value)} placeholder="e.g. Chevening Scholarship" />
            </div>
            <div className="space-y-1">
              <Label>Country *</Label>
              <Input value={form.country} onChange={e => set("country", e.target.value)} placeholder="e.g. United Kingdom" />
            </div>
            <div className="space-y-1">
              <Label>Degree Level *</Label>
              <Input value={form.degreeLevel} onChange={e => set("degreeLevel", e.target.value)} placeholder="e.g. Postgraduate" />
            </div>
            <div className="space-y-1">
              <Label>Funding Type *</Label>
              <Input value={form.fundingType} onChange={e => set("fundingType", e.target.value)} placeholder="e.g. Fully Funded" />
            </div>
            <div className="space-y-1">
              <Label>Deadline *</Label>
              <Input type="date" value={form.deadline} onChange={e => set("deadline", e.target.value)} placeholder="e.g. 2024-11-05" />
            </div>
            <div className="space-y-1">
              <Label>Amount</Label>
              <Input value={form.amount ?? ""} onChange={e => set("amount", e.target.value)} placeholder="e.g. Full tuition + stipend" />
            </div>
            <div className="space-y-1">
              <Label>Apply URL</Label>
              <Input value={form.applyUrl ?? ""} onChange={e => set("applyUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="space-y-1">
              <Label>Image URL</Label>
              <Input value={form.imageUrl ?? ""} onChange={e => set("imageUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Description *</Label>
              <Textarea rows={4} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Describe the scholarship..." />
            </div>
            <div className="col-span-2 flex items-center gap-2 mt-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
              <Checkbox id="sch-featured" checked={form.featured ?? false} onCheckedChange={v => set("featured", !!v)} />
              <Label htmlFor="sch-featured" className="font-semibold cursor-pointer">Featured on homepage</Label>
            </div>
          </div>
          <DialogFooter className="pt-4">
            <Button variant="outline" onClick={() => setOpen(false)} className="rounded-full">Cancel</Button>
            <Button onClick={handleSave} disabled={saving} className="bg-primary hover:bg-primary/90 rounded-full px-8">
              {saving ? "Saving..." : editing ? "Update Scholarship" : "Create Scholarship"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
