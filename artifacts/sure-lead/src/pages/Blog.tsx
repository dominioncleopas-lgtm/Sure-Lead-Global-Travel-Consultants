import { useState } from "react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { useListBlogPosts, getListBlogPostsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Clock, Calendar, ArrowRight, Search, Tag } from "lucide-react";

export function Blog() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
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
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  // Derive categories from posts
  const categories = ["All", ...Array.from(new Set(posts?.map(p => p.category) || []))];
  
  const filteredPosts = posts?.filter(post => 
    selectedCategory === "All" || post.category === selectedCategory
  );

  const featuredPost = filteredPosts?.find(p => p.featured) || filteredPosts?.[0];
  const regularPosts = filteredPosts?.filter(p => p.id !== featuredPost?.id);

  // Estimate reading time based on content length
  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-[#0A3D91] pt-24 pb-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1456324504439-367cee3b3c32?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-poppins mb-6"
          >
            Insights & <span className="gradient-text-gold">Resources</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto font-light mb-10"
          >
            Expert advice, inspiring stories, and the latest updates in international education.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-md mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input 
              placeholder="Search articles..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder:text-blue-200/70 rounded-full focus-visible:ring-white/30 text-lg backdrop-blur-sm"
            />
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          <Tag className="text-gray-400 mr-2" size={20} />
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat 
                  ? "bg-primary text-white shadow-md" 
                  : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="text-center py-20 text-muted-foreground text-lg">Loading articles...</div>
        ) : filteredPosts?.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[24px] border border-gray-100 shadow-sm">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <Search size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 font-poppins">No articles found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <>
            {/* Featured Article Hero */}
            {featuredPost && selectedCategory === "All" && search === "" && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16 bg-white rounded-[32px] border border-gray-100 shadow-xl overflow-hidden hover-lift group flex flex-col lg:flex-row"
              >
                <div className="lg:w-3/5 relative h-64 lg:h-auto overflow-hidden">
                  {featuredPost.imageUrl ? (
                    <img src={featuredPost.imageUrl} alt={featuredPost.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full premium-gradient-bg flex items-center justify-center">
                      <span className="text-white/30 font-poppins font-bold text-4xl text-center px-10">{featuredPost.title}</span>
                    </div>
                  )}
                  <div className="absolute top-6 left-6 bg-secondary text-secondary-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                    Featured
                  </div>
                </div>
                <div className="lg:w-2/5 p-10 lg:p-14 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm font-medium text-gray-500 mb-6">
                    <span className="text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider text-xs">
                      {featuredPost.category}
                    </span>
                    <span className="flex items-center">
                      <Calendar size={14} className="mr-1.5" />
                      {new Date(featuredPost.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center">
                      <Clock size={14} className="mr-1.5" />
                      {getReadingTime(featuredPost.content)} min read
                    </span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-poppins leading-tight group-hover:text-primary transition-colors">
                    <Link href={`/blog/${featuredPost.id}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="text-gray-600 mb-8 text-lg line-clamp-3 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                        {featuredPost.author.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-900">{featuredPost.author}</span>
                    </div>
                    <Link href={`/blog/${featuredPost.id}`} className="flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors">
                      Read Article <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Regular Posts Grid */}
            <motion.div variants={container} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts?.map((post) => (
                <motion.div key={post.id} variants={item} className="bg-white rounded-[24px] border border-gray-100 overflow-hidden shadow-sm hover-lift flex flex-col group">
                  {post.imageUrl ? (
                    <div className="h-56 overflow-hidden">
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                  ) : (
                    <div className="h-56 bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
                      <span className="text-blue-200 font-poppins font-bold text-2xl text-center leading-snug">{post.title}</span>
                    </div>
                  )}
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-4 text-xs font-medium text-gray-500">
                      <span className="text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        {getReadingTime(post.content)} min
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.id}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed flex-1">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-auto">
                      <span className="text-sm text-gray-500 flex items-center">
                        <Calendar size={14} className="mr-1.5" />
                        {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                      <Link href={`/blog/${post.id}`} className="text-primary font-semibold text-sm hover:text-secondary transition-colors flex items-center gap-1 group/link">
                        Read More
                        <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
