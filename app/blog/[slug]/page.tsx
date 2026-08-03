"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fetchHashnodePosts, BlogPost, FALLBACK_BLOG_POSTS } from "@/content/blog";
import { SOCIAL_CONFIG } from "@/config/social";
import { PROFILE_CONFIG } from "@/config/profile";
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

      const livePosts = await fetchHashnodePosts(SOCIAL_CONFIG.github.username);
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
      <div className="py-32 flex flex-col items-center justify-center text-muted-foreground font-tech space-y-3">
        <div className="w-6 h-6 border-2 border-muted-foreground border-t-foreground rounded-full animate-spin" />
        <p className="text-xs">Loading Article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        <h2 className="text-2xl font-bold text-foreground">Blog post not found</h2>
        <Button asChild className="mt-4 border border-border">
          <Link href="/blog">Back to Blog</Link>
        </Button>
      </div>
    );
  }

  const isHtml = post.content.includes("<") && post.content.includes(">");

  const getExtendedContent = () => {
    return (
      <div className="space-y-6 text-foreground font-sans leading-relaxed">
        <p>
          When engineering web applications, performance optimization is essential. In this article, we explore strategies to reduce runtime overhead, optimize bundle footprints, and structure components for maximum responsiveness.
        </p>
        
        <h3 className="text-xl font-bold text-foreground mt-6 font-sans">1. Code Splitting & Dynamic Imports</h3>
        <p>
          De-prioritize non-critical client modules using dynamic imports to minimize the initial JS parse workload.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-6 font-sans">2. Strict Type Boundaries & Design Tokens</h3>
        <p>
          Using explicit TypeScript interfaces and semantic CSS design tokens ensures high maintainability and effortless theme switching.
        </p>
      </div>
    );
  };

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center text-xs font-tech text-muted-foreground hover:text-foreground no-underline transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            Back to Blog
          </Link>
        </div>

        {/* Blog Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-tech text-muted-foreground">
            <span className="bg-foreground text-background font-bold text-[10px] px-2.5 py-0.5 rounded uppercase">
              {post.category}
            </span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground font-sans font-light leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        <hr className="border-border" />

        {/* Blog Content Panel */}
        <article className="p-6 sm:p-8 rounded-xl border border-border bg-card article-body">
          {isHtml ? (
            <div 
              className="blog-html-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          ) : (
            getExtendedContent()
          )}
        </article>

        {/* Author Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl border border-border bg-card font-tech text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-border bg-muted flex items-center justify-center font-bold text-foreground">
              LP
            </div>
            <div>
              <p className="font-bold text-foreground">{PROFILE_CONFIG.name}</p>
              <p className="text-muted-foreground font-sans font-light text-[11px]">{PROFILE_CONFIG.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
