import { useState, useMemo } from "react";
import {
  useListUniversities, getListUniversitiesQueryKey,
  useDeleteUniversity, useCreateUniversity, useUpdateUniversity,
  type University, type UniversityInput,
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

const EMPTY: UniversityInput = {
  name: "", country: "", degreeType: "", description: "",
  ranking: undefined, tuitionRange: "", imageUrl: "", websiteUrl: "", featured: false,
};

export function AdminUniversities() {
  const { data: items, isLoading } = useListUniversities({}, {
    query: { queryKey: getListUniversitiesQueryKey({}) },
  });
  const deleteItem = useDeleteUniversity();
  const createItem = useCreateUniversity();
  const updateItem = useUpdateUniversity();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<University | null>(null);
  const [form, setForm] = useState<UniversityInput>(EMPTY);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<keyof University>("createdAt");
  const [sortDesc, setSortDesc] = useState(true);
  const itemsPerPage = 10;

  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListUniversitiesQueryKey() });

  const openAdd = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (item: University) => {
    setEditing(item);
    setForm({
      name: item.name, country: item.country, degreeType: item.degreeType,
      description: item.description, ranking: item.ranking ?? undefined,
      tuitionRange: item.tuitionRange ?? "", imageUrl: item.imageUrl ?? "",
      websiteUrl: item.websiteUrl ?? "", featured: item.featured ?? false,
    });
    setOpen(true);
  };

  const handleSave = () => {
    setSaving(true);
    if (editing) {
      updateItem.mutate({ id: editing.id, data: form }, {
        onSuccess: () => { toast({ title: "University updated" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    } else {
      createItem.mutate({ data: form }, {
        onSuccess: () => { toast({ title: "University created" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this university?")) {
      deleteItem.mutate({ id }, {
        onSuccess: () => { toast({ title: "Deleted" }); invalidate(); },
      });
    }
  };

  const set = (k: keyof UniversityInput, v: string | boolean | number | undefined) =>
    setForm(f => ({ ...f, [k]: v }));

  const handleSort = (field: keyof University) => {
    if (sortField === field) {
      setSortDesc(!sortDesc);
    } else {
      setSortField(field);
      setSortDesc(false);
    }
  };

  const processedData = useMemo(() => {
    if (!items) return [];
    
    // Filter
    let result = items.filter(s => 
      s.name.toLowerCase().includes(search.toLowerCase()) || 
      s.country.toLowerCase().includes(search.toLowerCase())
    );
    
    // Sort
    result = [...result].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDesc ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDesc ? bVal - aVal : aVal - bVal;
      }
      return 0;
    });
    
    return result;
  }, [items, search, sortField, sortDesc]);

  const totalPages = Math.ceil(processedData.length / itemsPerPage);
  const paginated = processedData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const SortableHead = ({ field, children }: { field: keyof University, children: React.ReactNode }) => (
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
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Universities</h1>
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <Input 
              placeholder="Search name or country..." 
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="pl-9 bg-white"
            />
          </div>
          <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90 shrink-0 shadow-md rounded-full px-6">
            <Plus size={16} /> Add University
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50 border-b">
            <TableRow>
              <SortableHead field="name">Name</SortableHead>
              <SortableHead field="country">Country</SortableHead>
              <SortableHead field="degreeType">Degree Types</SortableHead>
              <SortableHead field="ranking">Ranking</SortableHead>
              <TableHead className="font-semibold text-gray-900">Tuition</TableHead>
              <TableHead className="text-right font-semibold text-gray-900">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground">Loading...</TableCell></TableRow>
            ) : paginated?.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground">No records found.</TableCell></TableRow>
            ) : paginated?.map((item) => (
              <TableRow key={item.id} className="hover:bg-gray-50 transition-colors">
                <TableCell className="font-bold text-gray-900">{item.name}</TableCell>
                <TableCell className="text-gray-600 font-medium">{item.country}</TableCell>
                <TableCell><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-semibold uppercase">{item.degreeType}</span></TableCell>
                <TableCell>
                  {item.ranking ? (
                    <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded text-xs font-semibold">#{item.ranking}</span>
                  ) : "-"}
                </TableCell>
                <TableCell className="text-gray-600">{item.tuitionRange ?? "-"}</TableCell>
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
            <DialogTitle className="text-2xl font-poppins">{editing ? "Edit University" : "Add University"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1">
              <Label>Name *</Label>
              <Input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. University of Oxford" />
            </div>
            <div className="space-y-1">
              <Label>Country *</Label>
              <Input value={form.country} onChange={e => set("country", e.target.value)} placeholder="e.g. United Kingdom" />
            </div>
            <div className="space-y-1">
              <Label>Degree Types *</Label>
              <Input value={form.degreeType} onChange={e => set("degreeType", e.target.value)} placeholder="e.g. Bachelor, Master, PhD" />
            </div>
            <div className="space-y-1">
              <Label>World Ranking</Label>
              <Input
                type="number"
                value={form.ranking ?? ""}
                onChange={e => set("ranking", e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="e.g. 5"
              />
            </div>
            <div className="space-y-1">
              <Label>Tuition Range</Label>
              <Input value={form.tuitionRange ?? ""} onChange={e => set("tuitionRange", e.target.value)} placeholder="e.g. $20,000–$40,000/year" />
            </div>
            <div className="space-y-1">
              <Label>Website URL</Label>
              <Input value={form.websiteUrl ?? ""} onChange={e => set("websiteUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="space-y-1">
              <Label>Image URL</Label>
              <Input value={form.imageUrl ?? ""} onChange={e => set("imageUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Description *</Label>
              <Textarea rows={4} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Describe the university..." />
            </div>
            <div className="col-span-2 flex items-center gap-2 mt-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
              <Checkbox id="uni-featured" checked={form.featured ?? false} onCheckedChange={v => set("featured", !!v)} />
              <Label htmlFor="uni-featured" className="font-semibold cursor-pointer">Featured on homepage</Label>
            </div>
          </div>
          <DialogFooter className="pt-4">
            <Button variant="outline" onClick={() => setOpen(false)} className="rounded-full">Cancel</Button>
            <Button onClick={handleSave} disabled={saving} className="bg-primary hover:bg-primary/90 rounded-full px-8">
              {saving ? "Saving..." : editing ? "Update University" : "Create University"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
