"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { fetchHashnodePosts, BlogPost, FALLBACK_BLOG_POSTS } from "@/content/blog";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BlogPostPage() {
  const params = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
      if (!slug) return;

      const livePosts = await fetchHashnodePosts("lelienpanda");
      const found = livePosts.find((p) => p.slug === slug);
      if (found) {
        setPost(found);
      } else {
        const fallback = FALLBACK_BLOG_POSTS.find((p) => p.slug === slug);
        if (fallback) setPost(fallback);
      }
      setIsLoading(false);
    }
    loadPost();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="py-40 flex flex-col items-center justify-center text-slate-500 font-mono space-y-4">
        <div className="w-8 h-8 border-2 border-slate-700 border-t-primary rounded-full animate-spin" />
        <p className="text-xs">Resolving Secure Connection to Hashnode...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-20 text-center text-slate-400">
        <h2 className="text-2xl font-bold">Blog post not found</h2>
        <Button asChild className="mt-4">
          <Link href="/blog">Back to Blog</Link>
        </Button>
      </div>
    );
  }

  const isHtml = post.content.includes("<") && post.content.includes(">");

  // Inject richer technical content depending on the blog post slug
  const getExtendedContent = () => {
    if (post.slug === "building-performant-apps") {
      return (
        <div className="space-y-6">
          <p>
            When engineering Next.js applications, optimization is not an afterthought—it must be baked into the architecture. In this deep dive, we explore standard techniques to reduce runtime overhead, optimize bundle footprints, and structure components for speed.
          </p>
          
          <h3 className="text-xl font-bold text-white mt-8">1. Strategic Code Splitting & Dynamic Imports</h3>
          <p>
            By default, Next.js packs components into bundles based on routes. However, interactive modules like command palettes, charts, and heavy dashboards should be deferred using dynamic imports. This minimizes the initial script parsing workload.
          </p>
          
          <div className="bg-slate-950 border border-white/[0.08] rounded-xl p-5 font-mono text-xs overflow-x-auto text-slate-300">
            <span className="text-slate-500">// Dynamic loading for heavy components</span>
            <br />
            <span className="text-purple-400">import</span> {"{"} dynamic {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-400">'next/dynamic'</span>;
            <br />
            <br />
            <span className="text-purple-400">const</span> HeavyComponent = dynamic(() =&gt; <span className="text-purple-400">import</span>(<span className="text-emerald-400">'./HeavyComponent'</span>), {"{"}
            <br />
            &nbsp;&nbsp;ssr: <span className="text-amber-500">false</span>,
            <br />
            &nbsp;&nbsp;loading: () =&gt; &lt;<span className="text-blue-400">p</span>&gt;Loading Gateway...&lt;/<span className="text-blue-400">p</span>&gt;,
            <br />
            {"}"});
          </div>

          <h3 className="text-xl font-bold text-white mt-8">2. Optimizing React Re-renders</h3>
          <p>
            Unnecessary re-renders degrade responsiveness. Utilize React's hook ecosystem (such as memoization with <code className="bg-white/[0.05] px-1.5 py-0.5 rounded text-amber-400">useMemo</code> and <code className="bg-white/[0.05] px-1.5 py-0.5 rounded text-amber-400">useCallback</code>) to block component redraws when data dependencies remain unchanged.
          </p>

          <blockquote className="border-l-2 border-primary pl-4 py-1 text-slate-400 italic">
            "Performance is the baseline user experience. If your application takes longer than 1.5 seconds to interact with, you are losing users."
          </blockquote>
          
          <h3 className="text-xl font-bold text-white mt-8">3. Bundle Optimization and Tree Shaking</h3>
          <p>
            Verify that your external dependencies support ES Modules (ESM) to permit tree shaking. Many popular icon packages import massive asset barrels that block compiler pathways; prefer targeting specific sub-modules to keep compiles clean.
          </p>
        </div>
      );
    }
    
    // Default system guidelines for Design Systems
    return (
      <div className="space-y-6">
        <p>
          Building a scalable, production-ready design system requires establishing a clear token taxonomy, solid utility classes, and highly reusable components. A design system is more than a style guide; it is a shared grammar between engineering and design.
        </p>

        <h3 className="text-xl font-bold text-white mt-8">1. Establishing Design Tokens</h3>
        <p>
          Design tokens are the atomic values of a design system (e.g., colors, spacing increments, radii, font sizes). By declaring these values as HSL CSS variables, we make it trivial to toggle system color palettes (such as light, dark, or neon configurations) at the application root.
        </p>

        <div className="bg-slate-950 border border-white/[0.08] rounded-xl p-5 font-mono text-xs overflow-x-auto text-slate-300">
          <span className="text-slate-500">/* Declaring core tokens as HSL values */</span>
          <br />
          :root {"{"}
          <br />
          &nbsp;&nbsp;--background: 250 84% 2%;
          <br />
          &nbsp;&nbsp;--primary: 262 80% 60%;
          <br />
          &nbsp;&nbsp;--accent: 190 90% 50%;
          <br />
          &nbsp;&nbsp;--radius: 0.75rem;
          <br />
          {"}"}
        </div>

        <h3 className="text-xl font-bold text-white mt-8">2. Composability Over Custom Styling</h3>
        <p>
          Avoid writing ad-hoc, isolated styles for every page. Instead, build clean UI layouts using composable layout grids and standardized class configurations to guarantee interface visual consistency.
        </p>

        <h3 className="text-xl font-bold text-white mt-8">3. Strict Accessibility Patterns</h3>
        <p>
          A design system must prioritize accessibility. Incorporate high-contrast text tags, focus outline styling for mouse-less navigation, and appropriate WAI-ARIA labels to serve all users without exception.
        </p>
      </div>
    );
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Button variant="ghost" asChild className="mb-4 hover:text-primary transition-colors text-slate-400 group">
            <Link href="/blog" className="no-underline flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> 
              Back to Blog
            </Link>
          </Button>
        </motion.div>

        {/* Blog Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
            <span className="bg-primary/20 border border-primary/30 text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
              {post.category}
            </span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
            {post.title}
          </h1>

          <p className="text-xl text-slate-400 font-light leading-relaxed">
            {post.excerpt}
          </p>
        </motion.div>

        <hr className="border-white/[0.05]" />

        {/* Blog Content Panel */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel rounded-2xl p-6 md:p-10 text-slate-300 leading-relaxed font-light space-y-6"
        >
          {isHtml ? (
            <div 
              className="blog-html-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          ) : (
            getExtendedContent()
          )}
        </motion.article>

        {/* Share and Footer Dashboard */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/[0.01] border border-white/[0.05] p-6 rounded-2xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-white">
              ME
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Written by Portfolio Developer</p>
              <p className="text-xs text-slate-500">Senior Frontend Architect</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Share</span>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => alert("Copied link to clipboard!")} className="rounded-lg border-white/[0.08] hover:bg-white/[0.03] text-xs">
                Copy Link
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
