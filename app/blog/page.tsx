"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BLOG_POSTS, fetchHashnodePosts, BlogPost } from "@/content/blog";
import { SOCIAL_CONFIG } from "@/config/social";
import { ArrowRight, BookOpen } from "lucide-react";

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadHashnode() {
      const livePosts = await fetchHashnodePosts(SOCIAL_CONFIG.github.username);
      if (livePosts && livePosts.length > 0) {
        setPosts(livePosts);
      }
      setIsLoading(false);
    }
    loadHashnode();
  }, []);

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const otherPosts = posts.filter((p) => p.id !== featuredPost?.id);

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Technical Writing
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl font-sans font-light">
              Articles and notes regarding software architecture, frontend performance, and web systems design.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] text-muted-foreground font-tech border border-border bg-muted/30 p-3 rounded-lg max-w-2xl">
            <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Technical Blog Active
            </span>
            <span>•</span>
            <span>Articles Published</span>
          </div>
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center gap-2 text-xs font-tech text-muted-foreground">
            <div className="w-3.5 h-3.5 border-2 border-muted-foreground border-t-foreground rounded-full animate-spin" />
            Fetching articles...
          </div>
        )}

        {/* Featured Post */}
        {!isLoading && featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 rounded-xl border border-border bg-card space-y-4 shadow-xs group"
          >
            <a 
              href={featuredPost.externalUrl || `/blog/${featuredPost.slug}`}
              target={featuredPost.externalUrl ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="block no-underline space-y-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-tech">
                  <span className="bg-foreground text-background font-bold text-[10px] px-2.5 py-0.5 rounded uppercase">
                    Featured
                  </span>
                  <span className="text-muted-foreground">{featuredPost.date}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{featuredPost.readTime}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:underline">
                  {featuredPost.title}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans font-light">
                  {featuredPost.excerpt}
                </p>
              </div>
              
              <div className="flex items-center gap-1.5 text-xs font-tech font-bold text-foreground">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
          </motion.div>
        )}

        {/* Other Posts Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
            {otherPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="p-5 rounded-xl border border-border bg-card hover:border-foreground/40 transition-all duration-200 flex flex-col justify-between group"
              >
                <a 
                  href={post.externalUrl || `/blog/${post.slug}`}
                  target={post.externalUrl ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="block no-underline space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-tech text-muted-foreground">
                      <span className="font-bold text-foreground uppercase text-[10px]">{post.category}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light">
                      {post.excerpt}
                    </p>
                  </div>
                  
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-tech font-bold text-foreground">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
