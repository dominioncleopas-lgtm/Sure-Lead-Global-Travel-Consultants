import { useState } from "react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { useListBlogPosts, getListBlogPostsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";

export function Blog() {
  const [search, setSearch] = useState("");
  const { data: posts, isLoading } = useListBlogPosts({ search }, {
    query: { queryKey: getListBlogPostsQueryKey({ search }) }
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-primary mb-4 font-poppins">Blog & Resources</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Insights, guides, and updates on international education.
            </p>
          </div>
          <div className="w-full md:w-72">
            <Input 
              placeholder="Search articles..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading articles...</div>
        ) : posts?.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground bg-white rounded-xl border border-border">No articles found.</div>
        ) : (
          <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts?.map((post) => (
              <motion.div key={post.id} variants={item} className="bg-white rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                {post.imageUrl ? (
                  <div className="h-56 overflow-hidden bg-muted">
                    <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition-transform hover:scale-105" />
                  </div>
                ) : (
                  <div className="h-48 bg-primary/5 flex items-center justify-center">
                    <span className="text-primary/20 font-poppins font-bold text-xl px-6 text-center">{post.title}</span>
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-secondary/10 text-secondary-foreground text-xs font-semibold px-2.5 py-0.5 rounded uppercase tracking-wider">{post.category}</span>
                    <span className="text-xs text-muted-foreground">{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3 font-poppins line-clamp-2">
                    <Link href={`/blog/${post.id}`} className="hover:text-secondary transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground mb-6 line-clamp-3 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
                    <span className="text-sm font-medium text-gray-700">{post.author}</span>
                    <Link href={`/blog/${post.id}`} className="text-primary font-semibold text-sm hover:text-secondary transition-colors flex items-center gap-1">
                      Read More
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
