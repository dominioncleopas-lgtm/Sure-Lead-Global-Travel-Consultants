import { useState } from "react";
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
import { Plus, Edit, Trash2 } from "lucide-react";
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins text-gray-900">Universities</h1>
        <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus size={16} /> Add University
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Degree Types</TableHead>
              <TableHead>Ranking</TableHead>
              <TableHead>Tuition</TableHead>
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
                <TableCell className="font-medium text-gray-900">{item.name}</TableCell>
                <TableCell>{item.country}</TableCell>
                <TableCell>{item.degreeType}</TableCell>
                <TableCell>{item.ranking ? `#${item.ranking}` : "-"}</TableCell>
                <TableCell>{item.tuitionRange ?? "-"}</TableCell>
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
            <DialogTitle>{editing ? "Edit University" : "Add University"}</DialogTitle>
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
            <div className="col-span-2 flex items-center gap-2">
              <Checkbox id="uni-featured" checked={form.featured ?? false} onCheckedChange={v => set("featured", !!v)} />
              <Label htmlFor="uni-featured">Featured on homepage</Label>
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
