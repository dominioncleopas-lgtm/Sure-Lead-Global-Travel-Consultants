import { useState } from "react";
import {
  useListInternships, getListInternshipsQueryKey,
  useDeleteInternship, useCreateInternship, useUpdateInternship,
  type Internship, type InternshipInput,
} from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const EMPTY: InternshipInput = {
  title: "", company: "", country: "", field: "",
  duration: "", description: "", stipend: "", imageUrl: "", applyUrl: "",
};

export function AdminInternships() {
  const { data: items, isLoading } = useListInternships({}, {
    query: { queryKey: getListInternshipsQueryKey({}) },
  });
  const deleteItem = useDeleteInternship();
  const createItem = useCreateInternship();
  const updateItem = useUpdateInternship();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Internship | null>(null);
  const [form, setForm] = useState<InternshipInput>(EMPTY);
  const [saving, setSaving] = useState(false);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListInternshipsQueryKey() });

  const openAdd = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (item: Internship) => {
    setEditing(item);
    setForm({
      title: item.title, company: item.company, country: item.country,
      field: item.field, duration: item.duration, description: item.description,
      stipend: item.stipend ?? "", imageUrl: item.imageUrl ?? "", applyUrl: item.applyUrl ?? "",
    });
    setOpen(true);
  };

  const handleSave = () => {
    setSaving(true);
    if (editing) {
      updateItem.mutate({ id: editing.id, data: form }, {
        onSuccess: () => { toast({ title: "Internship updated" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    } else {
      createItem.mutate({ data: form }, {
        onSuccess: () => { toast({ title: "Internship created" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this internship?")) {
      deleteItem.mutate({ id }, {
        onSuccess: () => { toast({ title: "Deleted" }); invalidate(); },
      });
    }
  };

  const set = (k: keyof InternshipInput, v: string) =>
    setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins text-gray-900">Internships</h1>
        <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus size={16} /> Add Internship
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Field</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Loading...</TableCell></TableRow>
            ) : items?.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No records found.</TableCell></TableRow>
            ) : items?.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium text-gray-900">{item.title}</TableCell>
                <TableCell>{item.company}</TableCell>
                <TableCell>{item.country}</TableCell>
                <TableCell>{item.field}</TableCell>
                <TableCell>{item.duration}</TableCell>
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
            <DialogTitle>{editing ? "Edit Internship" : "Add Internship"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1">
              <Label>Title *</Label>
              <Input value={form.title} onChange={e => set("title", e.target.value)} placeholder="e.g. Software Engineering Intern" />
            </div>
            <div className="space-y-1">
              <Label>Company *</Label>
              <Input value={form.company} onChange={e => set("company", e.target.value)} placeholder="e.g. Google" />
            </div>
            <div className="space-y-1">
              <Label>Country *</Label>
              <Input value={form.country} onChange={e => set("country", e.target.value)} placeholder="e.g. United States" />
            </div>
            <div className="space-y-1">
              <Label>Field *</Label>
              <Input value={form.field} onChange={e => set("field", e.target.value)} placeholder="e.g. Technology" />
            </div>
            <div className="space-y-1">
              <Label>Duration *</Label>
              <Input value={form.duration} onChange={e => set("duration", e.target.value)} placeholder="e.g. 3 months" />
            </div>
            <div className="space-y-1">
              <Label>Stipend</Label>
              <Input value={form.stipend ?? ""} onChange={e => set("stipend", e.target.value)} placeholder="e.g. $5,000/month" />
            </div>
            <div className="space-y-1">
              <Label>Apply URL</Label>
              <Input value={form.applyUrl ?? ""} onChange={e => set("applyUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="space-y-1 col-span-2">
              <Label>Image URL</Label>
              <Input value={form.imageUrl ?? ""} onChange={e => set("imageUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Description *</Label>
              <Textarea rows={4} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Describe the internship..." />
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
