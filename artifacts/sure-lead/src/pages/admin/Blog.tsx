import { useState, useMemo } from "react";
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
import { Plus, Edit, Trash2, Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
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

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<keyof BlogPost>("createdAt");
  const [sortDesc, setSortDesc] = useState(true);
  const itemsPerPage = 10;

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

  const handleSort = (field: keyof BlogPost) => {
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
      s.title.toLowerCase().includes(search.toLowerCase()) || 
      s.author.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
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
  }, [items, search, sortField, sortDesc]);

  const totalPages = Math.ceil(processedData.length / itemsPerPage);
  const paginated = processedData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const SortableHead = ({ field, children }: { field: keyof BlogPost, children: React.ReactNode }) => (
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
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Blog Posts</h1>
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <Input 
              placeholder="Search title, author..." 
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="pl-9 bg-white"
            />
          </div>
          <Button onClick={openAdd} className="gap-2 bg-primary hover:bg-primary/90 shrink-0 shadow-md rounded-full px-6">
            <Plus size={16} /> New Post
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50 border-b">
            <TableRow>
              <SortableHead field="title">Title</SortableHead>
              <SortableHead field="category">Category</SortableHead>
              <SortableHead field="author">Author</SortableHead>
              <TableHead className="font-semibold text-gray-900">Featured</TableHead>
              <SortableHead field="createdAt">Published</SortableHead>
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
                <TableCell className="font-bold text-gray-900 max-w-[220px] truncate">{item.title}</TableCell>
                <TableCell><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-semibold uppercase">{item.category}</span></TableCell>
                <TableCell className="text-gray-600 font-medium">{item.author}</TableCell>
                <TableCell>{item.featured ? <span className="text-green-600 font-bold">✓</span> : <span className="text-gray-300">—</span>}</TableCell>
                <TableCell className="text-gray-500">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "-"}</TableCell>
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
            <DialogTitle className="text-2xl font-poppins">{editing ? "Edit Blog Post" : "New Blog Post"}</DialogTitle>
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
            <div className="col-span-2 flex items-center gap-2 mt-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
              <Checkbox id="blog-featured" checked={form.featured ?? false} onCheckedChange={v => set("featured", !!v)} />
              <Label htmlFor="blog-featured" className="font-semibold cursor-pointer">Featured post</Label>
            </div>
          </div>
          <DialogFooter className="pt-4">
            <Button variant="outline" onClick={() => setOpen(false)} className="rounded-full">Cancel</Button>
            <Button onClick={handleSave} disabled={saving} className="bg-primary hover:bg-primary/90 rounded-full px-8">
              {saving ? "Saving..." : editing ? "Update Post" : "Publish Post"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
