import { useState } from "react";
import {
  useListTestimonials, getListTestimonialsQueryKey,
  useDeleteTestimonial, useCreateTestimonial, useUpdateTestimonial,
  type Testimonial, type TestimonialInput,
} from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const EMPTY: TestimonialInput = {
  studentName: "", country: "", university: "", program: "",
  story: "", rating: 5, photoUrl: "", videoUrl: "", featured: false,
};

export function AdminTestimonials() {
  const { data: items, isLoading } = useListTestimonials({}, {
    query: { queryKey: getListTestimonialsQueryKey({}) },
  });
  const deleteItem = useDeleteTestimonial();
  const createItem = useCreateTestimonial();
  const updateItem = useUpdateTestimonial();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<TestimonialInput>(EMPTY);
  const [saving, setSaving] = useState(false);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });

  const openAdd = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (item: Testimonial) => {
    setEditing(item);
    setForm({
      studentName: item.studentName, country: item.country, university: item.university,
      program: item.program ?? "", story: item.story, rating: item.rating,
      photoUrl: item.photoUrl ?? "", videoUrl: item.videoUrl ?? "", featured: item.featured ?? false,
    });
    setOpen(true);
  };

  const handleSave = () => {
    setSaving(true);
    if (editing) {
      updateItem.mutate({ id: editing.id, data: form }, {
        onSuccess: () => { toast({ title: "Testimonial updated" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    } else {
      createItem.mutate({ data: form }, {
        onSuccess: () => { toast({ title: "Testimonial created" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this testimonial?")) {
      deleteItem.mutate({ id }, {
        onSuccess: () => { toast({ title: "Deleted" }); invalidate(); },
      });
    }
  };

  const set = (k: keyof TestimonialInput, v: string | boolean | number) =>
    setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins text-gray-900">Testimonials</h1>
        <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus size={16} /> Add Testimonial
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>University</TableHead>
              <TableHead>Program</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">Loading...</TableCell></TableRow>
            ) : items?.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No records found.</TableCell></TableRow>
            ) : items?.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium text-gray-900">{item.studentName}</TableCell>
                <TableCell>{item.country}</TableCell>
                <TableCell>{item.university}</TableCell>
                <TableCell className="max-w-[140px] truncate">{item.program ?? "-"}</TableCell>
                <TableCell>
                  <span className="flex items-center gap-1">
                    {item.rating} <Star size={13} className="fill-amber-400 text-amber-400" />
                  </span>
                </TableCell>
                <TableCell>{item.featured ? "✓" : "—"}</TableCell>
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
            <DialogTitle>{editing ? "Edit Testimonial" : "Add Testimonial"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1">
              <Label>Student Name *</Label>
              <Input value={form.studentName} onChange={e => set("studentName", e.target.value)} placeholder="e.g. Amara Diallo" />
            </div>
            <div className="space-y-1">
              <Label>Country *</Label>
              <Input value={form.country} onChange={e => set("country", e.target.value)} placeholder="e.g. Nigeria" />
            </div>
            <div className="space-y-1">
              <Label>University *</Label>
              <Input value={form.university} onChange={e => set("university", e.target.value)} placeholder="e.g. University of Oxford" />
            </div>
            <div className="space-y-1">
              <Label>Program</Label>
              <Input value={form.program ?? ""} onChange={e => set("program", e.target.value)} placeholder="e.g. MSc Development Economics" />
            </div>
            <div className="space-y-1">
              <Label>Rating (1–5) *</Label>
              <Input
                type="number" min={1} max={5}
                value={form.rating}
                onChange={e => set("rating", Math.min(5, Math.max(1, parseInt(e.target.value) || 5)))}
              />
            </div>
            <div className="space-y-1">
              <Label>Photo URL</Label>
              <Input value={form.photoUrl ?? ""} onChange={e => set("photoUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="space-y-1">
              <Label>Video URL</Label>
              <Input value={form.videoUrl ?? ""} onChange={e => set("videoUrl", e.target.value)} placeholder="https://youtube.com/..." />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Story *</Label>
              <Textarea rows={5} value={form.story} onChange={e => set("story", e.target.value)} placeholder="Student's success story..." />
            </div>
            <div className="col-span-2 flex items-center gap-2">
              <Checkbox id="test-featured" checked={form.featured ?? false} onCheckedChange={v => set("featured", !!v)} />
              <Label htmlFor="test-featured">Featured on homepage</Label>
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
