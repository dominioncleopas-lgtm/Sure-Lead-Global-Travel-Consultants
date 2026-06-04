import { useRoute } from "wouter";
import { useGetBlogPost, getGetBlogPostQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function BlogPostDetail() {
  const [, params] = useRoute("/blog/:id");
  const postId = params?.id ? parseInt(params.id) : 0;

  const { data: post, isLoading } = useGetBlogPost(postId, {
    query: { 
      queryKey: getGetBlogPostQueryKey(postId),
      enabled: !!postId 
    }
  });

  if (isLoading) {
    return (
      <div className="py-20 bg-white min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          <Skeleton className="h-10 w-3/4 mb-6" />
          <Skeleton className="h-6 w-1/4 mb-12" />
          <Skeleton className="h-[400px] w-full rounded-xl mb-12" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-20 bg-white min-h-screen text-center">
        <h1 className="text-3xl font-bold text-primary mb-4 font-poppins">Post Not Found</h1>
        <p className="text-muted-foreground mb-8">The article you are looking for does not exist or has been removed.</p>
        <Button asChild><Link href="/blog">Back to Blog</Link></Button>
      </div>
    );
  }

  return (
    <article className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Link href="/blog" className="text-primary hover:text-secondary transition-colors inline-flex items-center gap-2 mb-8 font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to all articles
          </Link>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-secondary/10 text-secondary-foreground text-sm font-semibold px-3 py-1 rounded uppercase tracking-wider">{post.category}</span>
            <span className="text-muted-foreground">{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-poppins leading-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-4 text-muted-foreground border-b border-border pb-8 mb-8">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{post.author}</p>
              <p className="text-sm">Author</p>
            </div>
          </div>
        </div>

        {post.imageUrl && (
          <div className="mb-12 rounded-2xl overflow-hidden shadow-lg border border-border">
            <img src={post.imageUrl} alt={post.title} className="w-full h-auto object-cover max-h-[500px]" />
          </div>
        )}

        <div className="prose prose-lg max-w-none prose-headings:font-poppins prose-headings:text-primary prose-p:text-gray-700 prose-a:text-secondary hover:prose-a:text-primary">
          <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }} />
        </div>
        
        <div className="mt-16 pt-8 border-t border-border bg-gray-50 p-8 rounded-xl text-center">
          <h3 className="text-2xl font-bold text-primary mb-4 font-poppins">Ready to start your journey?</h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Get personalized guidance from our experts for your study abroad application.</p>
          <Button size="lg" asChild>
            <Link href="/consultation">Book a Free Consultation</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
