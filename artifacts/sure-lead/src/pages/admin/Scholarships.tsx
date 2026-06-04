import { useState } from "react";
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
import { Plus, Edit, Trash2 } from "lucide-react";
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins text-gray-900">Scholarships</h1>
        <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus size={16} /> Add Scholarship
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Level</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Loading...</TableCell></TableRow>
            ) : scholarships?.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No scholarships found.</TableCell></TableRow>
            ) : scholarships?.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium text-gray-900">{item.title}</TableCell>
                <TableCell>{item.country}</TableCell>
                <TableCell>{item.degreeLevel}</TableCell>
                <TableCell>{item.fundingType}</TableCell>
                <TableCell>{item.deadline}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600" onClick={() => openEdit(item)}><Edit size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Scholarship" : "Add Scholarship"}</DialogTitle>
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
              <Input value={form.deadline} onChange={e => set("deadline", e.target.value)} placeholder="e.g. 2024-11-05" />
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
            <div className="col-span-2 flex items-center gap-2">
              <Checkbox id="sch-featured" checked={form.featured ?? false} onCheckedChange={v => set("featured", !!v)} />
              <Label htmlFor="sch-featured">Featured on homepage</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving} className="bg-primary hover:bg-primary/90">
              {saving ? "Saving..." : editing ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
