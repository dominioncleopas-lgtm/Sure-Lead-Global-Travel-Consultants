import { useState } from "react";
import {
  useListBlogPosts, getListBlogPostsQueryKey,
  useDeleteBlogPost, useCreateBlogPost, useUpdateBlogPost,
  type BlogPost, type BlogPostInput,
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

const EMPTY: BlogPostInput = {
  title: "", slug: "", category: "", content: "",
  excerpt: "", author: "", imageUrl: "", featured: false,
};

const toSlug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function AdminBlog() {
  const { data: items, isLoading } = useListBlogPosts({}, {
    query: { queryKey: getListBlogPostsQueryKey({}) },
  });
  const deleteItem = useDeleteBlogPost();
  const createItem = useCreateBlogPost();
  const updateItem = useUpdateBlogPost();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<BlogPostInput>(EMPTY);
  const [saving, setSaving] = useState(false);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey() });

  const openAdd = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (item: BlogPost) => {
    setEditing(item);
    setForm({
      title: item.title, slug: item.slug, category: item.category,
      content: item.content, excerpt: item.excerpt, author: item.author,
      imageUrl: item.imageUrl ?? "", featured: item.featured ?? false,
    });
    setOpen(true);
  };

  const handleSave = () => {
    setSaving(true);
    if (editing) {
      updateItem.mutate({ id: editing.id, data: form }, {
        onSuccess: () => { toast({ title: "Post updated" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    } else {
      createItem.mutate({ data: form }, {
        onSuccess: () => { toast({ title: "Post created" }); invalidate(); setOpen(false); setSaving(false); },
        onError: () => { toast({ title: "Error saving", variant: "destructive" }); setSaving(false); },
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this blog post?")) {
      deleteItem.mutate({ id }, {
        onSuccess: () => { toast({ title: "Deleted" }); invalidate(); },
      });
    }
  };

  const set = (k: keyof BlogPostInput, v: string | boolean) =>
    setForm(f => ({ ...f, [k]: v }));

  const handleTitleChange = (v: string) => {
    setForm(f => ({
      ...f,
      title: v,
      slug: f.slug === toSlug(f.title) || f.slug === "" ? toSlug(v) : f.slug,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins text-gray-900">Blog Posts</h1>
        <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus size={16} /> New Post
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead>Published</TableHead>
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
                <TableCell className="font-medium text-gray-900 max-w-[220px] truncate">{item.title}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{item.author}</TableCell>
                <TableCell>{item.featured ? "✓" : "—"}</TableCell>
                <TableCell>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "-"}</TableCell>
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
            <DialogTitle>{editing ? "Edit Blog Post" : "New Blog Post"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1">
              <Label>Title *</Label>
              <Input value={form.title} onChange={e => handleTitleChange(e.target.value)} placeholder="e.g. How to Win Chevening" />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Slug *</Label>
              <Input value={form.slug} onChange={e => set("slug", e.target.value)} placeholder="auto-generated from title" />
            </div>
            <div className="space-y-1">
              <Label>Category *</Label>
              <Input value={form.category} onChange={e => set("category", e.target.value)} placeholder="e.g. Scholarships" />
            </div>
            <div className="space-y-1">
              <Label>Author *</Label>
              <Input value={form.author} onChange={e => set("author", e.target.value)} placeholder="e.g. Sure Lead Team" />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Excerpt *</Label>
              <Textarea rows={2} value={form.excerpt} onChange={e => set("excerpt", e.target.value)} placeholder="Short summary..." />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Content *</Label>
              <Textarea rows={8} value={form.content} onChange={e => set("content", e.target.value)} placeholder="Full post content..." />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Image URL</Label>
              <Input value={form.imageUrl ?? ""} onChange={e => set("imageUrl", e.target.value)} placeholder="https://..." />
            </div>
            <div className="col-span-2 flex items-center gap-2">
              <Checkbox id="blog-featured" checked={form.featured ?? false} onCheckedChange={v => set("featured", !!v)} />
              <Label htmlFor="blog-featured">Featured post</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving} className="bg-primary hover:bg-primary/90">
              {saving ? "Saving..." : editing ? "Update" : "Publish"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
